/* eslint-disable @typescript-eslint/no-require-imports -- isolated loader for server components and real Apollo queries. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');
const originalLoad = Module._load;
Module._load = function (id, parent, main) {
  // Each invocation represents a render after Next's persistent cache has expired.
  // Keep the real module lifetime and Apollo cache to detect cache layers hiding updates.
  if (id === 'next/cache') return { unstable_cache: fn => fn };
  if (id === '@/components/shop/ShopShell') return { __esModule: true, default: () => null };
  if (id === '@/components/product/ProductCard') return { ProductCard: () => null };
  if (id === '@/components/categories/CategoryProductsClient') return { CategoryProductsClient: () => null };
  if (id === '@/components/ui/BackButton') return { __esModule: true, default: () => null };
  if (id.startsWith('@/')) id = path.join(root, 'src', id.slice(2));
  return originalLoad.call(this, id, parent, main);
};
for (const ext of ['.ts', '.tsx']) require.extensions[ext] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
}).outputText, filename);

const base = 'https://category-fixture.invalid';
process.env.WP_INTERNAL_GRAPHQL_URL = `${base}/graphql`;
process.env.NEXT_PUBLIC_WP_GRAPHQL_URL = `${base}/graphql`;
let revision = 1;
global.fetch = async (input, init) => {
  assert.equal(new URL(input).origin, base);
  const { operationName, variables } = JSON.parse(init.body);
  const category = (slug, id) => ({ __typename: 'ProductCategory', id: String(id), databaseId: id, slug, name: `${slug}-${revision}`, description: '', image: null });
  let data;
  if (operationName === 'CategoryTree') data = { productCategory: { ...category(variables.slug, 1), children: { nodes: [category('child', 2)] } } };
  else if (operationName === 'ProductsByCategory') data = { products: { pageInfo: { endCursor: null, hasNextPage: false }, nodes: [{ __typename: 'SimpleProduct', id: 'p1', slug: 'product', name: `Product-${revision}`, price: `${revision}.00`, image: null }] } };
  else if (operationName === 'GetTopCategories') data = { productCategories: { nodes: [category('parent', 1)] } };
  else if (operationName === 'GetCategoriesTree') data = { productCategories: { nodes: [{ ...category('parent', 1), children: { nodes: [category('child', 2)] } }] } };
  else if (operationName === 'GetPwbBrands') data = { pwbBrands: { nodes: [] } };
  else throw new Error(`Unexpected operation: ${operationName}`);
  return new Response(JSON.stringify({ data }), { headers: { 'Content-Type': 'application/json' } });
};
const { client } = require('../src/lib/apollo-client.ts');
const route = require('../src/app/(shop)/categories/[...slug]/page.tsx');
const top = require('../src/components/categories/CategoriesPage.tsx').default;
const { getShopMenuData } = require('../src/lib/shop-menu-data.ts');
const props = slug => ({ params: Promise.resolve({ slug }), searchParams: Promise.resolve({}) });
test.beforeEach(async () => { revision = 1; await client.clearStore(); });

test('category metadata sees renamed subcategory after cache expiry without restarting the module', async () => {
  assert.match((await route.generateMetadata(props(['metadata-parent', 'child']))).title, /child-1/);
  revision = 2;
  assert.match((await route.generateMetadata(props(['metadata-parent', 'child']))).title, /child-2/);
});

test('subcategory products refresh after cache expiry without restarting Apollo', async () => {
  assert.match(JSON.stringify(await route.default(props(['product-parent', 'child']))), /Product-1/);
  revision = 2;
  assert.match(JSON.stringify(await route.default(props(['product-parent', 'child']))), /Product-2/);
});

test('top category list refreshes after the outer cache expires', async () => {
  assert.match(JSON.stringify(await top()), /parent-1/);
  revision = 2;
  assert.match(JSON.stringify(await top()), /parent-2/);
});

test('shop navigation refreshes after the outer cache expires', async () => {
  assert.equal((await getShopMenuData()).categories[0]?.name, 'parent-1');
  revision = 2;
  assert.equal((await getShopMenuData()).categories[0]?.name, 'parent-2');
});

test('fresh server products reset the client pagination state for the same category', async () => {
  function productList(element) {
    if (!element || typeof element !== 'object') return null;
    if (element.props?.categoryId) return element;
    const children = element.props?.children;
    for (const child of Array.isArray(children) ? children : [children]) {
      const found = productList(child);
      if (found) return found;
    }
    return null;
  }
  const first = productList(await route.default(props(['refresh-parent', 'child'])));
  const unchanged = productList(await route.default(props(['refresh-parent', 'child'])));
  assert.ok(first && unchanged);
  assert.equal(first.key, unchanged.key, 'Unchanged source preserves loaded pages');
  revision = 2;
  const changed = productList(await route.default(props(['refresh-parent', 'child'])));
  assert.ok(changed);
  assert.notEqual(first.key, changed.key, 'Changed source must remount state initialized from server props');
});
