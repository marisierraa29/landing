import { useMemo, useState } from "react";

export default function App() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const heroPreviewLines = useMemo(
    () => ['Portada sugerida por IA', '"Viaje a la costa 2026"'],
    []
  );

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setStatus(`Gracias. Te contactaremos en ${trimmed}.`);
  }

  return (
    <div className="min-h-screen bg-[#f6f8f7] text-[#1f2d2a] font-sans leading-relaxed">
      <header className="sticky top-0 z-10 border-b border-[#dbe5e2] bg-[rgba(246,248,247,0.86)] backdrop-blur">
        <div className="mx-auto w-[92%] max-w-[1100px] flex items-center justify-between py-[14px]">
          <a href="#" className="font-bold tracking-[0.3px]">
            Book<span className="text-[#1ea884]">IA</span>
          </a>

          <nav className="hidden md:flex gap-5 text-[0.95rem] text-[#5f726d]">
            <a href="#como-funciona">Cómo funciona</a>
            <a href="#beneficios">Beneficios</a>
            <a href="#contacto">Contacto</a>
          </nav>

          <a
            className="hidden sm:inline-flex rounded-full bg-[#eaf3f0] px-[18px] py-[12px] font-semibold text-[#1f2d2a] hover:opacity-95"
            href="#contacto"
          >
            Empezar
          </a>
        </div>
      </header>

      <main>
        <section className="py-16 md:py-20">
          <div className="mx-auto w-[92%] max-w-[1100px] grid items-center gap-7 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <h1 className="mb-4 text-[clamp(2rem,4vw,3.3rem)] leading-[1.15]">
                Tu álbum de fotos perfecto, diseñado con inteligencia artificial
              </h1>
              <p className="mb-6 max-w-[58ch] text-[#5f726d]">
                Convierte tus recuerdos en un book elegante y personalizado en
                minutos. Sube tus fotos, elige tu estilo y deja que nuestra IA te
                ayude a crear una historia visual única.
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href="#contacto"
                  className="inline-flex rounded-full bg-[#34caa6] px-[18px] py-[12px] font-semibold text-[#073227] transition hover:-translate-y-[1px] hover:bg-[#3ee0ba]"
                >
                  Diseñar mi álbum
                </a>
                <a
                  href="#como-funciona"
                  className="inline-flex rounded-full bg-[#eaf3f0] px-[18px] py-[12px] font-semibold text-[#1f2d2a] hover:opacity-95"
                >
                  Ver proceso
                </a>
              </div>
            </div>

            <div className="rounded-[18px] border border-[#dbe5e2] bg-white p-5 shadow-[0_12px_28px_rgba(31,45,42,0.08)]">
              <div className="aspect-[4/5] rounded-2xl border border-dashed border-[#b6cbc5] bg-gradient-to-br from-[#f2faf7] to-[#e7f3ef] grid place-items-center px-5 py-6 text-center font-semibold text-[#3b5a52]">
                <div className="space-y-2">
                  <div>{heroPreviewLines[0]}</div>
                  <div>{heroPreviewLines[1]}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 md:py-16" id="como-funciona">
          <div className="mx-auto w-[92%] max-w-[1100px]">
            <h2 className="mb-3 text-[clamp(1.4rem,2vw,2rem)]">Cómo funciona</h2>
            <p className="mb-6 text-[#5f726d]">
              Proceso simple, guiado y cercano para que solo te preocupes por
              disfrutar tus recuerdos.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <article className="rounded-[18px] border border-[#dbe5e2] bg-white p-5">
                <div className="mb-3 grid h-8 w-8 place-items-center rounded-full bg-[#d8f4eb] font-bold text-sm text-[#0f5f4d]">
                  1
                </div>
                <h3 className="text-[1rem] font-semibold">Sube tus fotos</h3>
                <p className="mt-1 text-[0.95rem] text-[#5f726d]">
                  Selecciona imágenes desde tu móvil o computadora en pocos
                  clics.
                </p>
              </article>

              <article className="rounded-[18px] border border-[#dbe5e2] bg-white p-5">
                <div className="mb-3 grid h-8 w-8 place-items-center rounded-full bg-[#d8f4eb] font-bold text-sm text-[#0f5f4d]">
                  2
                </div>
                <h3 className="text-[1rem] font-semibold">Elige estilo y tono</h3>
                <p className="mt-1 text-[0.95rem] text-[#5f726d]">
                  Minimalista, romántico, familiar o aventura. La IA propone
                  paletas, composiciones y tipografías.
                </p>
              </article>

              <article className="rounded-[18px] border border-[#dbe5e2] bg-white p-5">
                <div className="mb-3 grid h-8 w-8 place-items-center rounded-full bg-[#d8f4eb] font-bold text-sm text-[#0f5f4d]">
                  3
                </div>
                <h3 className="text-[1rem] font-semibold">Revisa y ordena</h3>
                <p className="mt-1 text-[0.95rem] text-[#5f726d]">
                  Ajusta texto, páginas y portada. Aprueba tu book y recibe tu
                  álbum listo para imprimir.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="py-14 md:py-16" id="beneficios">
          <div className="mx-auto w-[92%] max-w-[1100px]">
            <h2 className="mb-3 text-[clamp(1.4rem,2vw,2rem)]">
              Por qué diseñarlo con BookIA
            </h2>
            <p className="mb-6 text-[#5f726d]">
              Tecnología útil y humana: resultados bonitos sin procesos
              complicados.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <article className="rounded-[18px] border border-[#dbe5e2] bg-white p-5">
                <h3 className="mb-2 text-[1rem] font-semibold">Diseño inteligente</h3>
                <p className="text-[0.95rem] text-[#5f726d]">
                  La IA detecta tus mejores fotos y propone un orden narrativo
                  para que tu álbum cuente una historia.
                </p>
              </article>

              <article className="rounded-[18px] border border-[#dbe5e2] bg-white p-5">
                <h3 className="mb-2 text-[1rem] font-semibold">Edición sencilla</h3>
                <p className="text-[0.95rem] text-[#5f726d]">
                  Interfaz clara y rápida para cambiar textos, fondos y estilos
                  sin conocimientos de diseño.
                </p>
              </article>

              <article className="rounded-[18px] border border-[#dbe5e2] bg-white p-5">
                <h3 className="mb-2 text-[1rem] font-semibold">Acabado premium</h3>
                <p className="text-[0.95rem] text-[#5f726d]">
                  Obtén un resultado elegante y moderno, ideal para regalar o
                  conservar recuerdos especiales.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="py-14 md:py-16" id="contacto">
          <div className="mx-auto w-[92%] max-w-[1100px]">
            <div className="flex flex-col gap-5 rounded-[18px] border border-[#cae9df] bg-gradient-to-br from-[#ecfbf6] to-[#ddf4ee] p-7 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-[520px]">
                <h2 className="mb-2 text-[1.6rem] font-bold">
                  Empieza hoy tu book personalizado
                </h2>
                <p className="text-[#5f726d]">
                  Déjanos tu correo y te enviamos acceso para crear tu primer
                  álbum con IA.
                </p>
              </div>

              <form className="flex flex-wrap items-center gap-2" onSubmit={handleSubmit}>
                <label htmlFor="email" className="sr-only">
                  Correo electrónico
                </label>
                <input
                  id="email"
                  type="email"
                  className="min-w-[240px] rounded-full border border-[#b9d8cf] bg-white px-4 py-3 font-sans outline-none focus:ring-2 focus:ring-[#34caa6]/40"
                  placeholder="tuemail@ejemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#34caa6] px-[18px] py-[12px] font-semibold text-[#073227] transition hover:-translate-y-[1px] hover:bg-[#3ee0ba]"
                >
                  Quiero mi demo
                </button>

                {status ? (
                  <p className="w-full pt-1 text-sm text-[#0f5f4d]" aria-live="polite">
                    {status}
                  </p>
                ) : null}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-8">
        <div className="mx-auto w-[92%] max-w-[1100px] text-[0.92rem] text-[#5f726d]">
          <p>BookIA · Álbumes de fotos diseñados con inteligencia artificial.</p>
        </div>
      </footer>
    </div>
  );
}

