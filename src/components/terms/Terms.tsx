import Link from "next/link";

export default function Terms() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10">
      </div>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* ANIMATED BORDER KARTICA */}
        <div className="animated-border rounded-4xl">
          <div className="animated-border-inner rounded-4xl border border-white/10 bg-slate-950/80 p-6 sm:p-8 lg:p-10 shadow-[0_0_45px_rgba(56,189,248,0.28)] backdrop-blur-xl text-slate-100">
            {/* HEADER */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-emerald-200 shadow-[0_0_18px_rgba(52,211,153,0.5)]">
                Uvjeti korištenja
              </div>
              <span className="text-xs text-slate-400">
                Zadnje ažuriranje: {new Date().getFullYear()}.
              </span>
            </div>

            <h1 className="mt-6 text-balance text-2xl font-semibold leading-snug text-slate-50 sm:text-3xl">
              Uvjeti kupnje i korištenja web trgovine{" "}
              <span className="text-cyan-300">www.zivic-elektro.shop</span>
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
              Ovi Uvjeti kupnje i uvjeti korištenja primjenjuju se na kupnju
              proizvoda putem web trgovine{" "}
              <span className="font-medium text-slate-100">
                www.zivic-elektro.shop
              </span>{" "}
              i čine sastavni dio ugovornog odnosa između kupca i Živić elektro
              tvrtke.
            </p>

            {/* UVJETI KUPNJE */}
            <section className="mt-8 space-y-3">
              <h2 className="text-lg font-semibold text-cyan-300">
                Uvjeti kupnje
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
                Putem web trgovine{" "}
                <span className="font-medium text-slate-100">
                  www.zivic-elektro.shop
                </span>{" "}
                kupcu je omogućena kupnja svih proizvoda koji se nalaze na
                navedenoj web trgovini.
              </p>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
                Cijene su iskazane s uključenim PDV-om.
              </p>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
                Valuta plaćanja je EURO (€) od 01.01.2023.
              </p>
            </section>

            {/* NARUČIVANJE */}
            <section className="mt-8 space-y-3">
              <h2 className="text-lg font-semibold text-cyan-300">
                Naručivanje
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
                Proizvodi se naručuju putem košarice.{" "}
                Ukoliko prodavatelj nije u mogućnosti isporučiti sve naručene
                proizvode, isporučit će raspoložive te o tome obavijestiti Kupca
                e-mailom ili telefonom s naznakom isporuke preostalih
                proizvoda.
              </p>
            </section>

            {/* DOSTAVA */}
            <section className="mt-8 space-y-3">
              <h2 className="text-lg font-semibold text-cyan-300">Dostava</h2>

              <h3 className="text-sm font-semibold text-cyan-500">
                Uvjeti dostave
              </h3>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
                Naručeni proizvod/i dostavljaju se do ulaza u stambeni objekt.{" "}
                Ukoliko se radi o stambenoj zgradi, dostavljač nije obvezan
                nositi proizvod/e do kata na kojem se nalazi kupac, već do
                ulaza u zgradu. Proizvod/i se dostavljaju na području cijele
                Republike Hrvatske.
              </p>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
                Cijena dostave je fiksna i iznosi{" "}
                <span className="font-medium text-slate-100">5,50 €</span>.
              </p>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
                Vrijeme dostave je do{" "}
                <span className="font-medium text-slate-100">
                  7 radnih dana
                </span>{" "}
                (osim otoci). Zbog specifičnosti dostave, točan termin dostave
                paketa na otoke možete saznati prilikom narudžbe. Ukoliko želite
                nešto napomenuti, molimo navedite to pod “napomena” prilikom
                naručivanja.
              </p>

              <h3 className="mt-4 text-sm font-semibold text-cyan-500">
                Ostali uvjeti dostave
              </h3>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
                Proizvodi će biti zapakirani tako da se uobičajenom
                manipulacijom u transportu ne mogu oštetiti. Kupac je dužan
                prilikom preuzimanja proizvoda provjeriti eventualna oštećenja i
                odmah ih reklamirati dostavnom radniku koji je robu dostavio,
                odnosno odbiti preuzeti pošiljku na kojoj su vidljiva vanjska
                oštećenja.
              </p>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
                Kupac je obavezan prilikom preuzimanja proizvoda potpisati
                otpremnicu te je kurirska služba uzima kao potvrdu o
                preuzimanju.
              </p>
            </section>

            {/* PLAĆANJE */}
            <section className="mt-8 space-y-3">
              <h2 className="text-lg font-semibold text-cyan-300">Plaćanje</h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
                Naručene proizvode s troškovima dostave Kupac će Prodavatelju
                platiti pouzećem prilikom dostave proizvoda, uplatom na
                Prodavateljev žiro-račun ili karticom.
              </p>
            </section>

            {/* JEDNOSTRANI RASKID UGOVORA */}
            <section className="mt-8 space-y-3">
              <h2 className="text-lg font-semibold text-cyan-300">
                Jednostrani raskid ugovora
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
                Ako ste robu kupili putem web trgovine kao potrošač, ugovor možete
                jednostrano raskinuti bez navođenja razloga u roku od 14 dana od
                dana kada ste vi ili osoba koju ste odredili (osim prijevoznika)
                preuzeli robu. Ako se proizvodi iz iste narudžbe isporučuju
                odvojeno, rok počinje preuzimanjem posljednjeg proizvoda. Pravo
                se ne primjenjuje u slučajevima izuzetima zakonom.
              </p>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
                Prije isteka roka pošaljite nedvosmislenu izjavu putem opcije{" "}
                <Link
                  href="/withdrawal"
                  className="font-medium text-cyan-300 underline underline-offset-2"
                >
                  Raskid ugovora
                </Link>{" "}
                (poveznica je dostupna i u potvrdi narudžbe), e-poštom na{" "}
                <a
                  href="mailto:prodaja@zivic-elektro.com"
                  className="font-medium text-cyan-300 underline underline-offset-2"
                >
                  prodaja@zivic-elektro.com
                </a>{" "}
                ili poštom na adresu za povrat navedenu niže. Ako zahtjev
                pošaljete putem webshopa, bez odgađanja ćemo vam e-poštom poslati
                potvrdu primitka sa sadržajem izjave te datumom i vremenom slanja.
              </p>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
                Robu pošaljite ili predajte bez nepotrebnog odgađanja, a
                najkasnije u roku od 14 dana od dana slanja izjave o raskidu,
                osim ako smo ponudili da je preuzmemo. Adresa za povrat:{" "}
                <span className="font-medium text-slate-100">
                  Živić Elektro, Lokvanjski sokak 6, 32000 Vukovar
                </span>
                .
              </p>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
                Kod jednostranog raskida ugovora potrošač snosi samo izravne
                troškove povrata robe, osim ako smo pristali snositi ih ili vas
                prije kupnje nismo obavijestili da ih snosite vi. Ako robu zbog
                njezine prirode nije moguće vratiti običnom poštom, trošak
                povratnog prijevoza ili procjena njegova najvišeg iznosa
                navodi se prije kupnje.
              </p>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
                Kod raskida cijele narudžbe uplaćeni iznos, uključujući trošak
                najjeftinije ponuđene standardne dostave, vraćamo bez odgađanja,
                najkasnije u roku od 14 dana od primitka izjave. Povrat vršimo
                istim načinom plaćanja, osim ako izričito pristanete na drugi
                način bez dodatnog troška. Ako nismo ponudili preuzimanje,
                povrat možemo zadržati dok ne primimo robu ili dokaz da je
                poslana, ovisno o tome što nastupi prije.
              </p>
              <h3 className="text-sm font-semibold text-cyan-500">
                Primjer obrasca za jednostrani raskid
              </h3>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
                Obrazac nije obvezan. Možete kopirati sljedeći tekst te dopuniti
                podatke o robi i narudžbi:
              </p>
              <div className="space-y-1 rounded-lg border border-white/10 p-4 text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
                <p>Za: Živić Elektro, Lokvanjski sokak 6, 32000 Vukovar</p>
                <p>E-pošta: prodaja@zivic-elektro.com</p>
                <p>
                  Ovime izjavljujem da jednostrano raskidam ugovor o kupnji
                  sljedeće robe: [naziv robe].
                </p>
                <p>Broj narudžbe: [broj narudžbe]</p>
                <p>Datum narudžbe i datum primitka: [datumi]</p>
                <p>Ime i prezime te adresa potrošača: [podaci]</p>
                <p>Datum i potpis (potpis samo na papiru): [datum/potpis]</p>
              </div>
            </section>

            {/* REKLAMACIJE */}
            <section className="mt-8 space-y-3">
              <h2 className="text-lg font-semibold text-cyan-300">
                Reklamacije i pisani prigovori
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
                Reklamacije zbog oštećenja, nedostatka ili pogrešne isporuke
                odvojene su od prava na jednostrani raskid bez navođenja razloga.
                Pisani prigovor možete poslati na{" "}
                <a
                  href="mailto:prodaja@zivic-elektro.com"
                  className="font-medium text-cyan-300 underline underline-offset-2"
                >
                  prodaja@zivic-elektro.com
                </a>
                . Kod opravdane reklamacije snosimo potrebne troškove
                preuzimanja radi popravka ili zamjene, odnosno povrata kada se
                ugovor raskida zbog nedostatka.
              </p>
            </section>

            {/* NEWSLETTER */}
            <section className="mt-8 space-y-3">
              <h2 className="text-lg font-semibold text-cyan-300">
                Newsletter
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
                Prilikom registracije na{" "}
                <span className="font-medium text-slate-100">
                  www.zivic-elektro.shop
                </span>{" "}
                web trgovinu svaki korisnik se automatski prijavljuje na
                newsletter.
              </p>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
                Moguće je opozvati dolazak newslettera na način da, kada se
                primi prvi newsletter, kliknete na poveznicu „ovdje se odjavi sa
                newsletter-a“.
              </p>
            </section>

            {/* IZMJENE UVJETA + KONTAKT */}
            <section className="mt-8 space-y-3">
              <h2 className="text-lg font-semibold text-cyan-300">
                Izmjene uvjeta i kontakt
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
                <span className="font-medium text-slate-100">
                  www.zivic-elektro.shop
                </span>{" "}
                ima pravo u svakom trenutku izmijeniti ili dopuniti sadržaj
                Internet trgovine, kao i ove Uvjete kupnje.
              </p>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-[0.95rem]">
                Za sva dodatna pitanja slobodno nas kontaktirajte putem
                e-maila:{" "}
                <a
                  href="mailto:prodaja@zivic-elektro.com"
                  className="font-medium text-cyan-300 hover:text-cyan-200 underline underline-offset-2"
                >
                  prodaja@zivic-elektro.com
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
