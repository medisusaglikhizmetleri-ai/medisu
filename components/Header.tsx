              ? "max-h-[850px] border-t border-slate-200"
              : "max-h-0"
          }`}
        >
          <nav className="mx-auto max-w-7xl p-5">
            <div className="space-y-1">
              <a
                href={`${homePath}#top`}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 font-medium text-slate-800 hover:bg-slate-100"
              >
                {t.nav.home}
              </a>

              <a
                href={`${homePath}#services`}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 font-medium text-slate-800 hover:bg-slate-100"
              >
                {t.nav.services}
              </a>

              <a
                href={`${homePath}#about`}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 font-medium text-slate-800 hover:bg-slate-100"
              >
                {t.nav.about}
              </a>

              <a
                href={`${homePath}#contact`}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 font-medium text-slate-800 hover:bg-slate-100"
              >
                {t.nav.contact}
              </a>
            </div>

            {/* MOBİL DİL SEÇİCİ */}
            <div className="mt-5">
              <div className="mb-2 text-sm font-semibold text-slate-500">
                Language
              </div>

              <div className="grid grid-cols-4 gap-2">
                {languages.map((language) => (
                  <Link
                    key={language.code}
                    href={language.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-center rounded-xl px-2 py-3 text-sm font-bold transition ${
                      locale === language.code
                        ? "bg-sky-800 text-white"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {language.flag} {language.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-5 rounded-2xl bg-slate-50 p-4">
              <div className="mb-3 flex items-center gap-2">
                <ShieldCheck
                  size={18}
                  className="text-emerald-600"
                />

                <span className="font-bold text-slate-800">
                  {t.header.assurance}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-sm text-slate-600">
                <div>✓ {t.header.expertStaff}</div>
                <div>✓ {t.header.districts}</div>
                <div>✓ {t.header.hygiene}</div>
                <div>✓ {t.header.contact24}</div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <a
                href="https://wa.me/905428939646"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-3 py-4 font-semibold text-white shadow-md transition hover:bg-emerald-600"
              >
                <MessageCircle size={19} />
                WhatsApp
              </a>

              <a
                href="tel:+905428939646"
                className="flex items-center justify-center gap-2 rounded-2xl bg-sky-800 px-3 py-4 font-semibold text-white shadow-md transition hover:bg-sky-900"
              >
                <Phone size={19} />
                {t.nav.call}
              </a>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
