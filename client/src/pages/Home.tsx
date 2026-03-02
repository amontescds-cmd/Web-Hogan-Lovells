import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { Streamdown } from 'streamdown';
import { useState } from "react";

/**
 * All content in this page are only for example, replace with your own feature implementation
 * When building pages, remember your instructions in Frontend Best Practices, Design Guide and Common Pitfalls
 */
export default function Home() {
  // If theme is switchable in App.tsx, we can implement theme toggling like this:
  // const { theme, toggleTheme } = useTheme();

  const [conclusionText, setConclusionText] = useState("");
  const [checkboxes, setCheckboxes] = useState({
    decision1: false,
    decision2: false,
    decision3: false,
  });

  const handleCheckboxChange = (key: "decision1" | "decision2" | "decision3") => {
    setCheckboxes((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const downloadSummary = () => {
    const summary = `
RESUMEN DE LA SESIÓN ESTRATÉGICA - HOGAN LOVELLS MÉXICO
========================================================

Fecha: ${new Date().toLocaleDateString("es-MX")}

DECISIONES TOMADAS:
${Object.entries(checkboxes)
  .filter(([, value]) => value)
  .map((_, i) => `${i + 1}. Decisión completada`)
  .join("\n")}

NOTAS Y CONCLUSIONES:
${conclusionText || "Sin notas registradas"}

---
Sesión facilitada por FARVIEW
    `;
    const element = document.createElement("a");
    element.setAttribute(
      "href",
      "data:text/plain;charset=utf-8," + encodeURIComponent(summary)
    );
    element.setAttribute("download", "resumen_sesion_hogan_lovells.txt");
    element.style.display = "none";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <main>
        {/* Hero Section */}
        <section className="section bg-gradient-to-br from-primary/10 to-secondary/10">
          <div className="container text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              FARVIEW
            </h1>
            <p className="text-2xl text-primary font-semibold mb-8">
              Sesión Estratégica
            </p>
            <div className="relative w-full h-96 bg-secondary/20 rounded-xl overflow-hidden mb-8">
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-muted-foreground">Carrusel de imágenes</p>
              </div>
            </div>
          </div>
        </section>

        {/* ¿Quiénes Somos? Section */}
        <section className="section bg-white">
          <div className="container">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8 text-center">
              ¿Quiénes Somos?
            </h2>
            <div className="max-w-3xl mx-auto">
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed text-justify">
                FARVIEW es una consultoría estratégica especializada en facilitar decisiones complejas en organizaciones de alto impacto. Trabajamos con líderes que buscan anticipar el futuro, redefinir su estrategia y ejecutar con precisión.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed text-justify">
                Nuestro enfoque combina prospectiva, análisis estratégico y facilitación de alto nivel para crear espacios donde las mejores decisiones emergen de forma natural.
              </p>
            </div>
          </div>
        </section>

        {/* Cómo Funciona Section */}
        <section className="section bg-secondary/5">
          <div className="container">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center">
              Cómo Funciona
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-xl font-bold text-primary mb-3">FWD Futures</h3>
                <p className="text-muted-foreground">
                  Prospectiva estratégica para anticipar cambios y oportunidades.
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-xl font-bold text-primary mb-3">FWD Strategy</h3>
                <p className="text-muted-foreground">
                  Redefinición de la propuesta de valor y posicionamiento.
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-xl font-bold text-primary mb-3">FWD Action Rooms</h3>
                <p className="text-muted-foreground">
                  Reuniones de alta eficiencia para decisiones críticas.
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-xl font-bold text-primary mb-3">FWD Execution</h3>
                <p className="text-muted-foreground">
                  Implementación coordinada y seguimiento de resultados.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FWD Action Rooms Section */}
        <section className="section bg-white">
          <div className="container">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8 text-center">
              FWD Action Rooms
            </h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed text-center">
                Las FWD Action Rooms son reuniones de alta eficiencia donde los líderes alinean visión, resuelven conflictos de criterio y se comprometen con la ejecución coordinada.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {[
                  "Claridad de Propósito",
                  "Diversidad de Perspectivas",
                  "Decisiones Coordinadas",
                  "Compromiso Ejecutivo",
                  "Seguimiento Riguroso",
                ].map((item, i) => (
                  <div key={i} className="bg-secondary/10 rounded-lg p-4 text-center">
                    <p className="font-bold text-foreground text-sm">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Metodología Section */}
        <section className="section bg-secondary/5">
          <div className="container">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8 text-center">
              Metodología
            </h2>
            <div className="max-w-4xl mx-auto mb-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                {[
                  "Escucha Activa",
                  "Análisis Profundo",
                  "Síntesis Estratégica",
                  "Facilitación Experta",
                ].map((item, i) => (
                  <div key={i} className="bg-white rounded-lg p-4 text-center shadow-sm">
                    <p className="font-bold text-foreground">{item}</p>
                  </div>
                ))}
              </div>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed text-justify">
                Nuestra propuesta de valor se fundamenta en cinco elementos clave: (1) Prospectiva rigurosa que anticipa cambios, (2) Estrategia clara que define dirección, (3) Facilitación experta que desbloquea decisiones, (4) Ejecución coordinada que genera resultados, (5) Seguimiento que asegura impacto sostenido.
              </p>
              <div className="relative w-full h-64 bg-secondary/20 rounded-xl overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-muted-foreground">Imagen XLeap - Metodología</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Para Hogan Lovells México Section */}
        <section className="section bg-white">
          <div className="container">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center">
              Para Hogan Lovells México
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-secondary/5 rounded-lg p-6 border-l-4 border-primary">
                <h3 className="text-xl font-bold text-foreground mb-3">
                  Anticipación de Tendencias y Cambios
                </h3>
                <p className="text-muted-foreground text-justify">
                  Utilizar FWD Futures (Previsión) para que Hogan Lovells anticipe cambios en jurisprudencia, regulaciones, y tendencias del mercado legal. Esto permite posicionar prácticas y servicios antes de que la demanda lo requiera, creando ventaja competitiva en sectores clave como Compliance, Arbitraje y M&A.
                </p>
              </div>
              <div className="bg-secondary/5 rounded-lg p-6 border-l-4 border-primary">
                <h3 className="text-xl font-bold text-foreground mb-3">
                  Redefinición Estratégica de la Propuesta de Valor
                </h3>
                <p className="text-muted-foreground text-justify">
                  Mediante FWD Strategy (Planeación estratégica), Hogan Lovells co-crea con su equipo de socios y líderes de práctica una estrategia clara que integre prospectiva, posicionamiento diferenciado y ejecución coordinada. Esto asegura que la estrategia sea una brújula viva que guía decisiones diarias, no solo un documento.
                </p>
              </div>
              <div className="bg-secondary/5 rounded-lg p-6 border-l-4 border-primary">
                <h3 className="text-xl font-bold text-foreground mb-3">
                  Alineamiento de Equipos en Temas Clave de la Firma
                </h3>
                <p className="text-muted-foreground text-justify">
                  Cuando Hogan Lovells necesita alinear equipos (Reuniones clave) en decisiones críticas (transacciones M&A, arbitrajes internacionales, respuestas de compliance), los FWD Action Rooms crean el espacio para que todos comprendan el "por qué", resuelvan conflictos de criterio y se comprometan con la ejecución coordinada. Acelera decisiones y reduce fricción.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Opciones Section */}
        <section className="section bg-secondary/5">
          <div className="container">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center">
              Cómo Podemos Trabajar Juntos
            </h2>
            <div className="max-w-2xl mx-auto">
              <div className="bg-white rounded-lg p-8 shadow-lg border-l-4 border-primary">
                <h3 className="text-2xl font-bold text-foreground mb-4">Cliente</h3>
                <p className="text-muted-foreground text-justify mb-6">
                  El primer paso es que Hogan Lovells prueba la metodología de FARVIEW en una práctica específica (Reunión Clave entre socios). Ej: Alineamiento ante retos actuales de la firma MX, retos de cambio internos/externos, análisis de portafolio de productos, planeación estratégica, previsión, etc. Esto sirve como un caso de éxito rotundo y una prueba de valor irrefutable para escalabilidad.
                </p>
                <Button className="w-full bg-primary hover:bg-primary/90">
                  Agendar una Reunión Clave
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Para Asociaciones Section */}
        <section className="section bg-gradient-to-r from-secondary/30 to-secondary/50 border-t-4 border-primary py-4">
          <div className="bg-white rounded-xl shadow-lg border-l-4 border-primary mx-4 md:mx-8 p-5">
            <div className="flex flex-col md:flex-row items-start gap-4">
              <div className="flex-shrink-0 text-4xl">🤝</div>
              <div className="flex-1">
                <div className="mb-2">
                  <h3 className="text-2xl font-bold text-foreground inline">Para Asociaciones Civiles</h3>
                  <p className="text-sm text-primary font-semibold inline ml-3">Alineamiento estratégico para organizaciones con múltiples actores</p>
                </div>
                
                <p className="text-sm text-muted-foreground mb-3 leading-snug text-justify">
                  Las asociaciones civiles enfrentan retos únicos: coordinar múltiples perspectivas, tomar decisiones complejas sobre reformas y políticas, y ejecutar con impacto. FARVIEW FWD Action Rooms crea el espacio para que líderes de diferentes áreas alineen visión, resuelvan conflictos de criterio y se comprometan con la ejecución coordinada.
                </p>

                <div className="grid grid-cols-3 gap-2 mb-3">
                  <div className="bg-secondary/20 rounded p-2">
                    <p className="font-bold text-foreground text-xs mb-0.5">✓ Decisiones Coordinadas</p>
                    <p className="text-xs text-muted-foreground text-justify">Múltiples actores, una dirección clara</p>
                  </div>
                  <div className="bg-secondary/20 rounded p-2">
                    <p className="font-bold text-foreground text-xs mb-0.5">✓ Impacto Amplificado</p>
                    <p className="text-xs text-muted-foreground text-justify">Estrategia compartida, ejecución ágil</p>
                  </div>
                  <div className="bg-secondary/20 rounded p-2">
                    <p className="font-bold text-foreground text-xs mb-0.5">✓ Confianza Interna</p>
                    <p className="text-xs text-muted-foreground text-justify">Transparencia en el "por qué" de cada decisión</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="bg-primary/5 border border-primary/20 rounded px-3 py-2 flex-1">
                    <p className="text-xs text-foreground font-semibold">💡 Oferta Especial: Costo especial para asociaciones civiles y organizaciones sin fines de lucro</p>
                  </div>
                  <button 
                    onClick={() => {
                      const message = `Hola, me interesa agendar una Reunión Clave para nuestra asociación. ¿Cuál es el costo especial para organizaciones sin fines de lucro?`;
                      alert(message);
                    }}
                    className="bg-primary hover:bg-primary/90 text-white font-bold py-2 px-6 rounded-lg transition-colors duration-200 text-sm flex-shrink-0 whitespace-nowrap"
                  >
                    Agendar una Reunión Clave
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Conclusiones Section */}
        <section className="section bg-white">
          <div className="container">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8 text-center">
              Conversemos Sobre el Futuro de{" "}
              <span className="text-primary">Hogan Lovells México</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto text-center">
              Exploraremos cómo FARVIEW puede potenciar tu organización y generar valor tangible.
            </p>

            <div className="max-w-3xl mx-auto">
              <div className="bg-secondary/5 rounded-lg p-8 border border-secondary/20">
                <h3 className="text-2xl font-bold text-foreground mb-6">
                  Conclusiones de la Sesión
                </h3>

                <div className="mb-6 space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={checkboxes.decision1}
                      onChange={() => handleCheckboxChange("decision1")}
                      className="w-5 h-5 rounded border-border"
                    />
                    <span className="text-foreground font-medium">
                      Decisión 1 completada
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={checkboxes.decision2}
                      onChange={() => handleCheckboxChange("decision2")}
                      className="w-5 h-5 rounded border-border"
                    />
                    <span className="text-foreground font-medium">
                      Decisión 2 completada
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={checkboxes.decision3}
                      onChange={() => handleCheckboxChange("decision3")}
                      className="w-5 h-5 rounded border-border"
                    />
                    <span className="text-foreground font-medium">
                      Decisión 3 completada
                    </span>
                  </label>
                </div>

                <textarea
                  value={conclusionText}
                  onChange={(e) => setConclusionText(e.target.value)}
                  placeholder="Escribe aquí tus notas, conclusiones y próximos pasos..."
                  className="w-full h-32 p-4 border border-border rounded-lg bg-white text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary mb-6"
                />

                <Button
                  onClick={downloadSummary}
                  className="w-full bg-primary hover:bg-primary/90"
                >
                  Descargar Resumen de la Sesión
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Logout Button */}
        <section className="section bg-secondary/5">
          <div className="container text-center">
            <Button
              onClick={() => {
                window.location.href = "/login";
              }}
              variant="outline"
            >
              Salir
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
}
