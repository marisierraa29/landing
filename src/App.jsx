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
    <div className="min-h-screen bg-[#f4efe7] text-[#3b2f2a] font-sans leading-relaxed">
      <header className="sticky top-0 z-10 border-b border-[#d8c8b8] bg-[rgba(244,239,231,0.88)] backdrop-blur">
        <div className="mx-auto w-[92%] max-w-[1100px] flex items-center justify-between py-[14px]">
          <a href="#" className="font-bold tracking-[0.3px]">
            Enmarcados
          </a>

          <nav className="hidden md:flex gap-5 text-[0.95rem] text-[#7a675b]">
            <a href="#como-funciona">Cómo funciona</a>
            <a href="#beneficios">Beneficios</a>
            <a href="#contacto">Contacto</a>
          </nav>

          <a
            className="hidden sm:inline-flex rounded-full bg-[#ede2d6] px-[18px] py-[12px] font-semibold text-[#3b2f2a] hover:opacity-95"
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
              <p className="mb-6 max-w-[58ch] text-[#7a675b]">
                Convierte tus recuerdos en un book elegante y personalizado en
                minutos. Sube tus fotos, elige tu estilo y deja que nuestra IA te
                ayude a crear una historia visual única.
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href="#contacto"
                  className="inline-flex rounded-full bg-[#b7794b] px-[18px] py-[12px] font-semibold text-[#fffaf5] transition hover:-translate-y-[1px] hover:bg-[#c98a5a]"
                >
                  Diseñar mi álbum
                </a>
                <a
                  href="#como-funciona"
                  className="inline-flex rounded-full bg-[#ede2d6] px-[18px] py-[12px] font-semibold text-[#3b2f2a] hover:opacity-95"
                >
                  Ver proceso
                </a>
              </div>
            </div>

            <div className="rounded-[18px] border border-[#d8c8b8] bg-[#fffaf5] p-5 shadow-[0_12px_28px_rgba(59,47,42,0.08)]">
              <div className="aspect-[4/5] rounded-2xl border border-dashed border-[#cdb8a3] bg-gradient-to-br from-[#f8f1e7] to-[#efe2d3] grid place-items-center px-5 py-6 text-center font-semibold text-[#8b5e3c]">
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
            <p className="mb-6 text-[#7a675b]">
              Proceso simple, guiado y cercano para que solo te preocupes por
              disfrutar tus recuerdos.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <article className="rounded-[18px] border border-[#d8c8b8] bg-[#fffaf5] p-5">
                <div className="mb-3 grid h-8 w-8 place-items-center rounded-full bg-[#e7d2bc] font-bold text-sm text-[#7b4c2f]">
                  1
                </div>
                <h3 className="text-[1rem] font-semibold">Sube tus fotos</h3>
                <p className="mt-1 text-[0.95rem] text-[#7a675b]">
                  Selecciona imágenes desde tu móvil o computadora en pocos
                  clics.
                </p>
              </article>

              <article className="rounded-[18px] border border-[#d8c8b8] bg-[#fffaf5] p-5">
                <div className="mb-3 grid h-8 w-8 place-items-center rounded-full bg-[#e7d2bc] font-bold text-sm text-[#7b4c2f]">
                  2
                </div>
                <h3 className="text-[1rem] font-semibold">Elige estilo y tono</h3>
                <p className="mt-1 text-[0.95rem] text-[#7a675b]">
                  Minimalista, romántico, familiar o aventura. La IA propone
                  paletas, composiciones y tipografías.
                </p>
              </article>

              <article className="rounded-[18px] border border-[#d8c8b8] bg-[#fffaf5] p-5">
                <div className="mb-3 grid h-8 w-8 place-items-center rounded-full bg-[#e7d2bc] font-bold text-sm text-[#7b4c2f]">
                  3
                </div>
                <h3 className="text-[1rem] font-semibold">Revisa y ordena</h3>
                <p className="mt-1 text-[0.95rem] text-[#7a675b]">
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
              Por qué diseñarlo con Enmarcados
            </h2>
            <p className="mb-6 text-[#7a675b]">
              Tecnología útil y humana: resultados bonitos sin procesos
              complicados.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <article className="rounded-[18px] border border-[#d8c8b8] bg-[#fffaf5] p-5">
                <h3 className="mb-2 text-[1rem] font-semibold">Diseño inteligente</h3>
                <p className="text-[0.95rem] text-[#7a675b]">
                  La IA detecta tus mejores fotos y propone un orden narrativo
                  para que tu álbum cuente una historia.
                </p>
              </article>

              <article className="rounded-[18px] border border-[#d8c8b8] bg-[#fffaf5] p-5">
                <h3 className="mb-2 text-[1rem] font-semibold">Edición sencilla</h3>
                <p className="text-[0.95rem] text-[#7a675b]">
                  Interfaz clara y rápida para cambiar textos, fondos y estilos
                  sin conocimientos de diseño.
                </p>
              </article>

              <article className="rounded-[18px] border border-[#d8c8b8] bg-[#fffaf5] p-5">
                <h3 className="mb-2 text-[1rem] font-semibold">Acabado premium</h3>
                <p className="text-[0.95rem] text-[#7a675b]">
                  Obtén un resultado elegante y moderno, ideal para regalar o
                  conservar recuerdos especiales.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="py-14 md:py-16" id="contacto">
          <div className="mx-auto w-[92%] max-w-[1100px]">
            <div className="flex flex-col gap-5 rounded-[18px] border border-[#d6bfa9] bg-gradient-to-br from-[#f3e6d8] to-[#e8d7c4] p-7 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-[520px]">
                <h2 className="mb-2 text-[1.6rem] font-bold">
                  Empieza hoy tu book personalizado
                </h2>
                <p className="text-[#7a675b]">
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
                  className="min-w-[240px] rounded-full border border-[#c8b29b] bg-[#fffaf5] px-4 py-3 font-sans outline-none focus:ring-2 focus:ring-[#b7794b]/40"
                  placeholder="tuemail@ejemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#b7794b] px-[18px] py-[12px] font-semibold text-[#fffaf5] transition hover:-translate-y-[1px] hover:bg-[#c98a5a]"
                >
                  Quiero mi demo
                </button>

                {status ? (
                  <p className="w-full pt-1 text-sm text-[#7b4c2f]" aria-live="polite">
                    {status}
                  </p>
                ) : null}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-8">
        <div className="mx-auto w-[92%] max-w-[1100px] text-[0.92rem] text-[#7a675b]">
          <p>Enmarcados · Álbumes de fotos diseñados con inteligencia artificial.</p>
        </div>
      </footer>
    </div>
  );
}

