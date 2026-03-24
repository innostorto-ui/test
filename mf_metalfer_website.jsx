export default function MFMetalferWebsite() {
  const categories = [
    { name: 'Utensileria', desc: 'Attrezzi professionali, chiavi, trapani e accessori per ogni lavoro.' },
    { name: 'Bulloneria', desc: 'Viti, tasselli, dadi e minuteria sempre disponibili.' },
    { name: 'Giardino', desc: 'Tubi, attrezzi ergonomici e soluzioni per la cura degli spazi esterni.' },
    { name: 'Casa & Pittura', desc: 'Vernici, pennelli, silicone e prodotti per la manutenzione domestica.' },
    { name: 'Elettricità', desc: 'Interruttori, prese, LED e articoli essenziali per piccoli impianti.' },
    { name: 'Ritiro in negozio', desc: 'Ordina online e passa a ritirare a Torre di Mosto.' },
  ];

  const products = [
    { category: 'Utensileria', name: 'Set Chiavi Combinate Professionali 12pz', price: 'EUR 28,90', oldPrice: 'EUR 38,00', badge: 'Offerta' },
    { category: 'Utensileria', name: 'Trapano Avvitatore 18V con 2 Batterie', price: 'EUR 79,90', badge: 'Top' },
    { category: 'Utensileria', name: 'Assortimento Viti e Tasselli 500pz', price: 'EUR 12,50', badge: 'Essenziale' },
    { category: 'Giardino', name: 'Tubo da Giardino 25m Antitorsione', price: 'EUR 34,90', oldPrice: 'EUR 44,00', badge: 'Offerta' },
    { category: 'Giardino', name: 'Set Attrezzi da Giardino Ergonomici 5pz', price: 'EUR 22,90', badge: 'Nuovo' },
    { category: 'Casa & Pittura', name: 'Vernice Murale Lavabile Bianca 10L', price: 'EUR 42,00', badge: 'Più venduto' },
    { category: 'Elettricità', name: 'Striscia LED 5m RGB con Telecomando', price: 'EUR 19,90', oldPrice: 'EUR 28,00', badge: 'Hot' },
    { category: 'Casa & Pittura', name: 'Silicone Universale Bianco 300ml', price: 'EUR 5,90', badge: 'Pratico' },
  ];

  const features = [
    'Oltre 10.000 referenze disponibili',
    'Spedizione in tutta Italia',
    'Famiglia e passione dal 1970',
    'Prezzi onesti, qualità garantita',
  ];

  const reviews = [
    '“Entri e non credi ai tuoi occhi: trovi davvero di tutto.”',
    '“Competenza vera, consigli utili e prodotti introvabili altrove.”',
    '“Negozio storico, ora finalmente anche online.”',
  ];

  return (
    <div className="min-h-screen bg-stone-50 text-zinc-900">
      <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <div className="text-xl font-black tracking-tight">MF Metalfer</div>
            <div className="text-xs uppercase tracking-[0.22em] text-zinc-500">Storto Ferramenta · Torre di Mosto</div>
          </div>
          <nav className="hidden gap-6 text-sm md:flex">
            <a href="#storia" className="hover:text-red-700">Storia</a>
            <a href="#categorie" className="hover:text-red-700">Categorie</a>
            <a href="#catalogo" className="hover:text-red-700">Catalogo</a>
            <a href="#recensioni" className="hover:text-red-700">Recensioni</a>
            <a href="#contatti" className="hover:text-red-700">Contatti</a>
          </nav>
        </div>
      </header>

      <section className="border-b border-zinc-200 bg-zinc-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-4 px-6 py-3 text-center text-xs font-medium uppercase tracking-[0.18em] md:grid-cols-4 md:text-sm">
          <div>Spedizione gratis sopra EUR 49</div>
          <div>Resi facili entro 30 giorni</div>
          <div>Ritiro gratuito in negozio</div>
          <div>+39 0421 324138</div>
        </div>
      </section>

      <main>
        <section id="storia" className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-[1.1fr_0.9fr] md:py-28">
          <div className="space-y-8">
            <div className="inline-flex rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-800">
              La nostra storia
            </div>
            <div className="space-y-5">
              <h1 className="max-w-4xl text-5xl font-black tracking-tight text-zinc-950 md:text-7xl">
                Una ferramenta leggendaria. Ora digitale.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-zinc-600 md:text-xl">
                Da Torre di Mosto al mondo, un click alla volta. La ferramenta storica del territorio porta online la stessa competenza,
                la stessa varietà e la stessa affidabilità di sempre.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a href="#catalogo" className="rounded-2xl bg-red-700 px-6 py-4 font-semibold text-white shadow-lg shadow-red-700/20 transition hover:-translate-y-0.5">
                Acquista online
              </a>
              <a href="#contatti" className="rounded-2xl border border-zinc-300 bg-white px-6 py-4 font-semibold text-zinc-900 transition hover:border-zinc-400">
                Chiama il negozio
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-8 shadow-2xl ring-1 ring-zinc-200">
            <div className="grid gap-4 sm:grid-cols-2">
              {features.map((feature) => (
                <div key={feature} className="rounded-2xl bg-stone-50 p-5">
                  <div className="mb-3 text-2xl">✓</div>
                  <p className="font-medium leading-7 text-zinc-700">{feature}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl bg-zinc-950 p-6 text-white">
              <div className="text-sm uppercase tracking-[0.18em] text-zinc-400">Dal 1970</div>
              <p className="mt-2 text-lg leading-8 text-zinc-100">
                Gestita da persone vere, competenti e disponibili. Prodotti originali, alcuni introvabili altrove.
              </p>
            </div>
          </div>
        </section>

        <section id="categorie" className="mx-auto max-w-7xl px-6 py-16">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-red-700">Esplora</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">Categorie principali</h2>
            </div>
            <a href="#catalogo" className="hidden text-sm font-semibold text-zinc-700 md:block">Vedi tutti i prodotti →</a>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {categories.map((item) => (
              <div key={item.name} className="group rounded-[1.75rem] border border-zinc-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-4 inline-flex rounded-full bg-zinc-950 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white">
                  {item.name}
                </div>
                <p className="text-base leading-7 text-zinc-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="catalogo" className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-red-700">Catalogo online</p>
                <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">Prodotti in evidenza</h2>
              </div>
              <div className="flex flex-wrap gap-2 text-sm">
                {['Tutti', 'Attrezzi', 'Giardino', 'Casa', 'Elettricità'].map((tab) => (
                  <span key={tab} className={`rounded-full px-4 py-2 font-medium ${tab === 'Tutti' ? 'bg-zinc-950 text-white' : 'bg-stone-100 text-zinc-600'}`}>
                    {tab}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {products.map((product) => (
                <div key={product.name} className="overflow-hidden rounded-[1.75rem] border border-zinc-200 bg-stone-50 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="h-44 bg-gradient-to-br from-zinc-100 via-white to-stone-200" />
                  <div className="space-y-4 p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">{product.category}</span>
                      <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">{product.badge}</span>
                    </div>
                    <h3 className="text-lg font-bold leading-7">{product.name}</h3>
                    <div className="text-sm text-zinc-500">★★★★★</div>
                    <div className="flex items-center gap-3">
                      <span className="text-xl font-black text-zinc-950">{product.price}</span>
                      {product.oldPrice && <span className="text-sm text-zinc-400 line-through">{product.oldPrice}</span>}
                    </div>
                    <button className="w-full rounded-2xl bg-zinc-950 px-4 py-3 font-semibold text-white transition hover:bg-red-700">
                      Aggiungi al carrello
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[2rem] bg-zinc-950 p-8 text-white md:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-red-300">Perché sceglierci</p>
            <h2 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">Il vantaggio Metalfer</h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-zinc-300">
              Non siamo un grande magazzino anonimo. Siamo persone vere, con esperienza vera, capaci di consigliare il prodotto giusto.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              'Prodotti rari che non trovi altrove',
              'Magazzino ordinato e catalogato',
              'Supporto reale da persone competenti',
              'Acquisto online con anima locale',
            ].map((point) => (
              <div key={point} className="rounded-[1.75rem] border border-zinc-200 bg-white p-7 shadow-sm">
                <div className="mb-3 text-2xl">●</div>
                <p className="text-lg font-semibold leading-8 text-zinc-800">{point}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="recensioni" className="bg-stone-100 py-16">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-10">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-red-700">Recensioni clienti</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">Cosa dicono di noi</h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-600">Voci autentiche dai nostri clienti su Google Maps.</p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {reviews.map((review) => (
                <div key={review} className="rounded-[1.75rem] bg-white p-7 shadow-sm ring-1 ring-zinc-200">
                  <div className="mb-4 text-sm text-zinc-500">★★★★★</div>
                  <p className="text-lg leading-8 text-zinc-700">{review}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <div className="rounded-[2.25rem] bg-red-700 px-8 py-12 text-white shadow-2xl md:px-12 md:py-16">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-red-100">Pronto a iniziare</p>
            <h2 className="mt-4 max-w-3xl text-4xl font-black tracking-tight md:text-6xl">Il tuo progetto comincia qui.</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-red-50">
              Ordina online, ritira in negozio o chiamaci direttamente. Siamo a Torre di Mosto dal 1970.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#catalogo" className="rounded-2xl bg-white px-6 py-4 font-semibold text-red-700">Acquista online</a>
              <a href="tel:+390421324138" className="rounded-2xl border border-white/40 px-6 py-4 font-semibold text-white">Chiama il negozio</a>
            </div>
          </div>
        </section>
      </main>

      <footer id="contatti" className="bg-zinc-950 text-zinc-200">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
          <div>
            <div className="text-2xl font-black text-white">MF Metalfer</div>
            <div className="mt-2 text-sm uppercase tracking-[0.2em] text-zinc-400">Storto Ferramenta · Torre di Mosto dal 1970</div>
            <p className="mt-5 max-w-md leading-8 text-zinc-300">
              La ferramenta storica di Torre di Mosto. Da mezzo secolo il punto di riferimento per il fai-da-te, l'edilizia e la casa nel veneziano.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold text-zinc-300">
              <span>✓ Spedizione Italia</span>
              <span>✓ Reso 30gg</span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-400">Categorie</h3>
            <ul className="mt-4 space-y-3 text-zinc-200">
              {['Utensileria', 'Bulloneria', 'Giardino', 'Pittura', 'Idraulica', 'Elettricità'].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-400">Informazioni</h3>
            <ul className="mt-4 space-y-3 text-zinc-200">
              {['Chi siamo', 'Come ordinare', 'Spedizioni & Resi', 'Ritiro in negozio', 'Privacy Policy', 'Termini di Servizio'].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-400">Contatti</h3>
            <div className="mt-4 space-y-3 leading-7 text-zinc-200">
              <p>Via II Giugno, 28<br />30020 Torre di Mosto (VE)</p>
              <p>+39 0421 324138</p>
              <p>Lun: 8:30-12:30 / 15-19:30<br />Mar-Ven: 8-12:30 / 15-19:30<br />Sab: 8-12:30 / 15:30-19<br />Dom: Chiuso</p>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 px-6 py-5 text-center text-sm text-zinc-500">
          © 2025 MF Metalfer - Storto Ferramenta S.r.l. - Torre di Mosto (VE)
        </div>
      </footer>
    </div>
  );
}
