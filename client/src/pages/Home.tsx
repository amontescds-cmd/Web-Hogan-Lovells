import { useState, useEffect } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, LogOut } from 'lucide-react';
import { useLocation } from 'wouter';

export default function Home() {
  const [expandedOption, setExpandedOption] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [, setLocation] = useLocation();

  const handleLogout = () => {
    if (window.confirm('¿Estás seguro de que quieres cerrar sesión?')) {
      localStorage.removeItem('farviewAuthenticated');
      setLocation('/login');
    }
  };
  
  // Conclusiones state
  const [conclusionesData, setConclusionesData] = useState({
    conclusiones: '',
    compromisos: {
      revisar: false,
      enviar: false,
      agendar: false
    },
    proximosPasos: '',
    responsables: ''
  });

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('farviewConclusiones');
    if (saved) {
      try {
        setConclusionesData(JSON.parse(saved));
      } catch (e) {
        console.error('Error loading saved data:', e);
      }
    }
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem('farviewConclusiones', JSON.stringify(conclusionesData));
  }, [conclusionesData]);

  const handleConclusionesChange = (field: string, value: any) => {
    setConclusionesData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleCompromisoChange = (key: string, value: boolean) => {
    setConclusionesData(prev => ({
      ...prev,
      compromisos: {
        ...prev.compromisos,
        [key]: value
      }
    }));
  };

  const generatePDF = () => {
    const { conclusiones, compromisos, proximosPasos, responsables } = conclusionesData;
    
    // Create text content
    const content = `FARVIEW - CONCLUSIONES DE LA SESIÓN\nZony Digital\n${new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}\n\n${'='.repeat(60)}\n\nCONCLUSIONES CLAVE:\n${conclusiones || '(Sin conclusiones registradas)'}\n\n${'='.repeat(60)}\n\nCOMPROMISOS:\n${compromisos.revisar ? '✓ Zony Digital: Revisar propuesta de FARVIEW' : '☐ Zony Digital: Revisar propuesta de FARVIEW'}\n${compromisos.enviar ? '✓ FARVIEW: Enviar plan de implementación' : '☐ FARVIEW: Enviar plan de implementación'}\n${compromisos.agendar ? '✓ Ambos: Agendar sesión' : '☐ Ambos: Agendar sesión'}\n\n${'='.repeat(60)}\n\nPRÓXIMOS PASOS:\n${proximosPasos || '(Sin próximos pasos registrados)'}\n\n${'='.repeat(60)}\n\nRESPONSABLES:\n${responsables || '(Sin responsables asignados)'}\n\n${'='.repeat(60)}\n\nGenerado por FARVIEW`;
    
    // Create blob and download
    const element = document.createElement('a');
    const file = new Blob([content], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `FARVIEW-Conclusiones-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const clearConclusiones = () => {
    if (window.confirm('¿Estás seguro de que quieres limpiar todas las conclusiones?')) {
      setConclusionesData({
        conclusiones: '',
        compromisos: {
          revisar: false,
          enviar: false,
          agendar: false
        },
        proximosPasos: '',
        responsables: ''
      });
      localStorage.removeItem('farviewConclusiones');
    }
  };

  const carouselImages = [
    'https://files.manuscdn.com/user_upload_by_module/session_file/310519663184083731/NQsmHXjLfKhESlVV.webp',
    'https://files.manuscdn.com/user_upload_by_module/session_file/310519663184083731/YnMANfYaeGUWgmJZ.webp'
  ];

  // Auto-rotate carousel every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [carouselImages.length]);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
  };

  const toggleOption = (id: string) => {
    setExpandedOption(expandedOption === id ? null : id);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Header */}
      <header className="fixed top-0 left-0 right-0 bg-white border-b border-border z-50 shadow-sm">
        <div className="container flex items-center justify-between h-16 md:h-20">
          <button onClick={() => scrollToSection('hero')} className="cursor-pointer hover:opacity-80 transition-opacity duration-200">
            <img src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663184083731/PSnJttTgiAObzNAf.png" alt="FARVIEW Logo" className="h-10 md:h-12" />
          </button>
          <nav className="hidden md:flex gap-10 items-center">
            <button onClick={() => scrollToSection('desafio')} className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-200" style={{display: 'none'}}>
              El Desafío
            </button>
            <button onClick={() => scrollToSection('quienes')} className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-200">
              ¿Quiénes Somos?
            </button>
            <button onClick={() => scrollToSection('funciona')} className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-200">
              Cómo Funciona
            </button>
            <button onClick={() => scrollToSection('action-rooms')} className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-200">
              FWD Action Rooms
            </button>
            <button onClick={() => scrollToSection('metodologia')} className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-200">
              Metodología
            </button>
            <button onClick={() => scrollToSection('zony')} className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-200">
              Para Hogan Lovells
            </button>
            <button onClick={() => scrollToSection('opciones')} className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-200">
              Opciones
            </button>
            <button onClick={() => scrollToSection('conclusiones')} className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-200">
              Conclusiones
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors ml-4 pl-4 border-l border-border"
              title="Cerrar sesión"
            >
              <LogOut className="w-4 h-4" />
              <span>Salir</span>
            </button>
          </nav>

        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="pt-40 pb-20 md:pt-48 md:pb-28 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-black text-primary mb-6 leading-tight" style={{fontSize: '19px'}}>
                Prospectiva - Estrategia - Alineamiento Grupal - Ejecución
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Cómo FARVIEW puede potenciar los proyectos en Hogan Lovells. Con Prospectiva, Estrategia y Alineamiento para líderes que quieren adelantarse al cambio y construir organizaciones con propósito.
              </p>

            </div>
            <div className="relative rounded-xl h-96 overflow-hidden border border-primary/10 bg-white">
              {/* Carousel Images */}
              <div className="relative w-full h-full">
                {carouselImages.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`Slide ${index + 1}`}
                    className={`absolute w-full h-full object-fill transition-opacity duration-500 ${
                      index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                ))}
              </div>

              {/* Indicator Dots */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                {carouselImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentImageIndex
                        ? 'bg-white w-8'
                        : 'bg-white/50 hover:bg-white/75'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* El Desafío Section - HIDDEN */}
      <section id="desafio" className="section bg-secondary/50" style={{display: 'none'}}>
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center">
            El Desafío de la <span className="text-primary">Complejidad</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl border border-border hover:border-primary hover:shadow-lg transition-all duration-300">
              <div className="text-4xl mb-4">👥</div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Múltiples Stakeholders</h3>
              <p className="text-muted-foreground">
                Zony Digital gestiona proyectos con inversionistas, constructores, gobierno y clientes con criterios e intereses diversos que requieren alineamiento constante.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-border hover:border-primary hover:shadow-lg transition-all duration-300">
              <div className="text-4xl mb-4">⚙️</div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Decisiones Críticas</h3>
              <p className="text-muted-foreground">
                Necesidad de tomar decisiones rápidas y fundamentadas en proyectos complejos donde el tiempo es crítico y los errores son costosos.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-border hover:border-primary hover:shadow-lg transition-all duration-300">
              <div className="text-4xl mb-4">📈</div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Mercado en Crecimiento</h3>
              <p className="text-muted-foreground">
                El nearshoring en el Bajío genera oportunidades sin precedentes, pero también presión por velocidad y precisión en la ejecución.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-border hover:border-primary hover:shadow-lg transition-all duration-300">
              <div className="text-4xl mb-4">🔗</div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Coordinación Efectiva</h3>
              <p className="text-muted-foreground">
                Proyectos complejos requieren coordinación entre equipos multidisciplinarios (arquitectos, ingenieros, financieros, legales).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ¿Quiénes Somos? Section */}
      <section id="quienes" className="section bg-white py-24">
        <div className="container flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12">
              ¿Quiénes Somos?
            </h2>
            <p className="text-2xl md:text-3xl text-center max-w-4xl mx-auto leading-relaxed">
            <span className="font-bold text-foreground">FARVIEW es una consultoría enfocada en anticipación estratégica, planeación y alineamiento grupal directivo.</span>
            <br />
              <span className="text-muted-foreground">Facilitamos reuniones clave con metodología propia para eficientar los planes y estrategias de las organizaciones.</span>
            </p>
          </div>
        </div>
      </section>

      {/* Cómo Funciona Section */}
      <section id="funciona" className="section bg-secondary/50">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center">
            ¿Qué y cómo lo hacemos?: <span className="text-primary">El Sistema FWD</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white p-8 rounded-xl border-2 border-primary hover:shadow-lg transition-all duration-300">
              <div className="text-5xl font-bold text-primary mb-4">1</div>
              <h3 className="text-xl font-bold text-foreground mb-3">FWD Futures</h3>
              <p className="text-muted-foreground">
                Análisis sistemático de señales globales, nacionales, sectoriales e identificación de oportunidades estratégicas en tu contexto específico.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-border hover:border-primary hover:shadow-lg transition-all duration-300">
              <div className="text-5xl font-bold text-primary mb-4">2</div>
              <h3 className="text-xl font-bold text-foreground mb-3">FWD Strategy</h3>
              <p className="text-muted-foreground">
                Co-creación de estrategia con tu equipo de liderazgo, asegurando propiedad, alineación y compromiso total.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-border hover:border-primary hover:shadow-lg transition-all duration-300">
              <div className="text-5xl font-bold text-primary mb-4">3</div>
              <h3 className="text-xl font-bold text-foreground mb-3">FWD Action Rooms</h3>
              <p className="text-muted-foreground">
                Reuniones facilitadas que generan claridad, participación equitativa, consenso y decisiones comprometidas.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-border hover:border-primary hover:shadow-lg transition-all duration-300">
              <div className="text-5xl font-bold text-primary mb-4">4</div>
              <h3 className="text-xl font-bold text-foreground mb-3">FWD Execution</h3>
              <p className="text-muted-foreground">
                Implementación, monitoreo y corrección de rumbo para mantener el impulso y adaptarse a cambios.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FWD Action Rooms - Detalle Section */}
      <section id="action-rooms" className="section bg-white">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-center">
            FWD Action Rooms: <span className="text-primary">Reuniones de Alta Eficiencia</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-12 text-center max-w-3xl mx-auto">
            Metodología diseñada para lograr:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Left Column */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-3">Claridad</h3>
                <p className="text-muted-foreground">
                  Todos los participantes comparten un entendimiento profundo del tema y los objetivos.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-3">Participación Equitativa</h3>
                <p className="text-muted-foreground">
                  Las estructuras de facilitación y la tecnología garantizan que todas las voces sean escuchadas, movilizando la inteligencia colectiva del grupo.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-3">Consenso Sólido</h3>
                <p className="text-muted-foreground">
                  Se construyen acuerdos robustos y duraderos, incluso en temas complejos o contenciosos.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-3">Decisiones Ejecutables</h3>
                <p className="text-muted-foreground">
                  El resultado de cada Action Room es un conjunto de decisiones claras, con responsables y plazos definidos, listas para ser implementadas.
                </p>
              </div>
            </div>
            
            {/* Right Column */}
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">Caracterizadas por su impacto en:</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold text-lg">•</span>
                  <span className="text-muted-foreground">Puntos analizados y terminados en el tiempo asignado</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold text-lg">•</span>
                  <span className="text-muted-foreground">Participación de los asistentes y creatividad aportada</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold text-lg">•</span>
                  <span className="text-muted-foreground">Profundidad del análisis de los temas</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold text-lg">•</span>
                  <span className="text-muted-foreground">Entendimiento y comprensión del tema en cuestión</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold text-lg">•</span>
                  <span className="text-muted-foreground">Solidez y convencimiento de las conclusiones alcanzadas</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Metodología y Propuesta de Valor Section */}
      <section id="metodologia" className="section bg-secondary/50">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-center">
            Nuestra Metodología y <span className="text-primary">Propuesta de Valor</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-12 text-center max-w-3xl mx-auto">
            Combinamos cuatro elementos clave para lograr resultados excepcionales:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Column 1: Elementos Clave */}
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">1. Facilitación Experta</h3>
                <p className="text-sm text-muted-foreground">
                  Más de 20 años de experiencia guiando a grupos directivos en conversaciones estratégicas.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">2. Estructuras de Participación Equitativa</h3>
                <p className="text-sm text-muted-foreground">
                  Metodologías probadas que aseguran un diálogo constructivo y evitan los sesgos grupales.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">3. Tecnología Colaborativa</h3>
                <p className="text-sm text-muted-foreground">
                  Un sistema que permite la participación simultánea, la priorización y la visualización de ideas en tiempo real. (La mejor tecnología)
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">4. Documentación Inmediata y Accionable</h3>
                <p className="text-sm text-muted-foreground">
                  Al final de la sesión o al otro día, se entrega un reporte completo con los acuerdos y los siguientes pasos.
                </p>
              </div>
            </div>
            
            {/* Column 2: Propuesta de Valor */}
            <div>
              <h3 className="text-lg font-bold text-primary mb-4">Nuestra propuesta de valor:</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold text-lg">•</span>
                  <div>
                    <span className="font-semibold text-sm text-foreground">Anticipación estratégica:</span>
                    <span className="text-xs text-muted-foreground"> Adelantarse a cambios</span>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold text-lg">•</span>
                  <div>
                    <span className="font-semibold text-sm text-foreground">Estrategias con factibilidad:</span>
                    <span className="text-xs text-muted-foreground"> Planes que funcionan</span>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold text-lg">•</span>
                  <div>
                    <span className="font-semibold text-sm text-foreground">Alineamiento:</span>
                    <span className="text-xs text-muted-foreground"> Todos en la misma dirección</span>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold text-lg">•</span>
                  <div>
                    <span className="font-semibold text-sm text-foreground">Ejecución ágil, flexible y adaptativa:</span>
                    <span className="text-xs text-muted-foreground"> Implementación rigurosa</span>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold text-lg">•</span>
                  <div>
                    <span className="font-semibold text-sm text-foreground">Dirección clara:</span>
                    <span className="text-xs text-muted-foreground"> Enfoque sin distracciones</span>
                  </div>
                </li>
              </ul>
            </div>
            
            {/* Column 3: XLeap Image */}
            <div className="flex items-center justify-center">
              <img 
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663184083731/bzSgOIiivCbmIazH.png" 
                alt="XLeap - Plataforma Colaborativa" 
                className="w-full h-auto rounded-lg shadow-md object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Para Zony Digital Section */}
      <section id="zony" className="section bg-white">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center">
            Cómo FARVIEW Potencia a <span className="text-primary">Hogan Lovells México</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl border border-border hover:border-primary hover:shadow-lg transition-all duration-300">
              <div className="text-5xl mb-4"></div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Anticipación de Tendencias y Cambios</h3>
              <p className="text-muted-foreground mb-6">
                Utilizar FWD Futures (Previsión) para que Hogan Lovells anticipe cambios en jurisprudencia, regulaciones, y tendencias del mercado legal. Esto permite posicionar prácticas y servicios antes de que la demanda lo requiera, creando ventaja competitiva en sectores clave como Compliance, Arbitraje y M&A.
              </p>
              <div className="flex items-center gap-2 text-sm text-primary font-semibold">
                <span>✓</span>
                <span>Liderazgo anticipado en prácticas estratégicas</span>
              </div>
            </div>
            <div className="bg-white p-8 rounded-xl border border-border hover:border-primary hover:shadow-lg transition-all duration-300">
              <div className="text-5xl mb-4"></div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Redefinición Estratégica de la Propuesta de Valor</h3>
              <p className="text-muted-foreground mb-6">
                Mediante FWD Strategy (Planeación estratégica), Hogan Lovells co-crea con su equipo de socios y líderes de práctica una estrategia clara que integre prospectiva, posicionamiento diferenciado y ejecución coordinada. Esto asegura que la estrategia sea una brújula viva que guía decisiones diarias, no solo un documento.
              </p>
              <div className="flex items-center gap-2 text-sm text-primary font-semibold">
                <span>✓</span>
                <span>Estrategia legal coherente y ejecutable</span>
              </div>
            </div>
            <div className="bg-white p-8 rounded-xl border border-border hover:border-primary hover:shadow-lg transition-all duration-300">
              <div className="text-5xl mb-4"></div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Alineamiento de Equipos en Temas Clave de la Firma</h3>
              <p className="text-muted-foreground mb-6">
                Cuando Hogan Lovells necesita alinear equipos (Reuniones clave) en decisiones críticas (transacciones M&A, arbitrajes internacionales, respuestas de compliance), los FWD Action Rooms crean el espacio para que todos comprendan el "por qué", resuelvan conflictos de criterio y se comprometan con la ejecución coordinada. Acelera decisiones y reduce fricción.
              </p>
              <div className="flex items-center gap-2 text-sm text-primary font-semibold">
                <span>✓</span>
                <span>Decisiones alineadas con velocidad y trazabilidad</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Opciones de Colaboración Section */}
      <section id="opciones" className="section bg-secondary/50">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center">
            Cómo Podemos <span className="text-primary">Trabajar Juntos</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Opción 1 */}
            <div
              className={`expandable-card ${expandedOption === 'opcion1' ? 'expanded' : ''} rounded-xl`}
              onClick={() => toggleOption('opcion1')}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold text-foreground">Cliente</h3>
                <ChevronDown
                  className={`text-primary transition-transform duration-300 ${
                    expandedOption === 'opcion1' ? 'rotate-180' : ''
                  }`}
                />
              </div>
              <p className="text-muted-foreground font-semibold mb-4">
                Hogan Lovells prueba FARVIEW en una práctica específica
              </p>
              {expandedOption === 'opcion1' && (
                <div className="mt-6 pt-6 border-t border-border space-y-4">
                  <div>
                    <h4 className="font-bold text-foreground mb-2">Descripción:</h4>
                    <p className="text-muted-foreground">
                      El primer paso es que Hogan Lovells prueba la metodología de FARVIEW en una práctica específica (Reunión Clave entre socios). Ej: Alineamiento ante retos actuales de la firma MX, restos de cambio internos/externos, análisis de portafolio de productos, etc.  Esto sirve como un caso de éxito rotundo y una prueba de valor irrefutable para escalabilidad.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-2">Beneficios:</h4>
                    <ul className="text-muted-foreground space-y-1">
                      <li>✓ Mayor visión y alineamiento de socios/aliados</li>
                      <li>✓ Estrategia con rumbo más claro</li>
                      <li>✓  Alineamiento y convencimiento de socios/aliados</li>
                      <li>✓ Despliegue para la ejecución ágil y optimizada en tiempos</li>
                    </ul>
                  </div>

                </div>
              )}
            </div>

            {/* Para Asociaciones Civiles - Recuadro especial compacto */}
            <div className="md:col-span-3 -mx-4 md:-mx-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl px-6 md:px-8 py-4 border border-blue-200 shadow-sm">
              <div className="flex flex-col md:flex-row gap-4 items-start">
                {/* Icono y Título */}
                <div className="flex-shrink-0">
                  <div className="text-3xl">🤝</div>
                </div>
                
                {/* Contenido principal */}
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground mb-0.5">Para Asociaciones Civiles</h3>
                  <p className="text-xs text-primary font-semibold mb-2">Alineamiento estratégico para organizaciones con múltiples actores</p>
                  
                  <p className="text-xs text-muted-foreground text-justify mb-3">
                    Las asociaciones civiles enfrentan retos únicos: coordinar múltiples perspectivas, tomar decisiones complejas sobre reformas y políticas, y ejecutar con impacto. FARVIEW FWD Action Rooms crea el espacio para que líderes de diferentes áreas alineen visión, resuelvan conflictos de criterio y se comprometan con la ejecución coordinada.
                  </p>
                  
                  {/* Beneficios en 3 columnas compactas */}
                  <div className="grid grid-cols-3 gap-2 mb-2">
                    <div className="text-xs">
                      <p className="font-bold text-foreground mb-1">✓ Decisiones Coordinadas</p>
                      <p className="text-muted-foreground">Múltiples actores, una dirección clara</p>
                    </div>
                    <div className="text-xs">
                      <p className="font-bold text-foreground mb-1">✓ Impacto Amplificado</p>
                      <p className="text-muted-foreground">Estrategia compartida, ejecución ágil</p>
                    </div>
                    <div className="text-xs">
                      <p className="font-bold text-foreground mb-1">✓ Confianza Interna</p>
                      <p className="text-muted-foreground">Transparencia en el "por qué" de cada decisión</p>
                    </div>
                  </div>
                  
                  {/* Oferta especial */}
                  <p className="text-xs text-primary font-semibold mb-2">💡 Oferta Especial: Costo especial para asociaciones civiles y organizaciones sin fines de lucro</p>
                </div>
                
                {/* Botón */}
                <div className="flex-shrink-0">
                  <button
                    onClick={() => alert('¡Gracias por tu interés! Nos pondremos en contacto pronto.')}
                    className="bg-primary hover:bg-primary/90 text-white font-bold py-2 px-4 rounded-lg whitespace-nowrap text-sm transition-colors"
                  >
                    Agendar una Reunión Clave
                  </button>
                </div>
              </div>
            </div>

            {/* Opción 2 */}
            <div
              className={`expandable-card ${expandedOption === 'opcion2' ? 'expanded' : ''} rounded-xl`}
              onClick={() => toggleOption('opcion2')}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold text-foreground">Aliado Estratégico</h3>
                <ChevronDown
                  className={`text-primary transition-transform duration-300 ${
                    expandedOption === 'opcion2' ? 'rotate-180' : ''
                  }`}
                />
              </div>
              <p className="text-muted-foreground font-semibold mb-4">
                Integrar FARVIEW en sesiones estratégicas de clientes
              </p>
              {expandedOption === 'opcion2' && (
                <div className="mt-6 pt-6 border-t border-border space-y-4">
                  <div>
                    <h4 className="font-bold text-foreground mb-2">Descripción:</h4>
                    <p className="text-muted-foreground">
                      Hogan Lovells integra a FARVIEW y los FWD Action Rooms como un servicio premium dentro de su portafolio para clientes corporativos, potenciando transacciones y decisiones estratégicas.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-2">Beneficios:</h4>
                    <ul className="text-muted-foreground space-y-1">
                      <li>✓ Servicios más valiosos</li>
                      <li>✓ Mayor margen</li>
                      <li>✓ Diferenciación competitiva</li>
                      <li>✓ Posicionamiento premium</li>
                    </ul>
                  </div>

                </div>
              )}
            </div>

            {/* Opción 3 */}
            <div
              className={`expandable-card ${expandedOption === 'opcion3' ? 'expanded' : ''} rounded-xl`}
              onClick={() => toggleOption('opcion3')}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold text-foreground">Cliente Referenciado</h3>
                <ChevronDown
                  className={`text-primary transition-transform duration-300 ${
                    expandedOption === 'opcion3' ? 'rotate-180' : ''
                  }`}
                />
              </div>
              <p className="text-muted-foreground font-semibold mb-4">
                Hogan Lovells como distribuidor/integrador
              </p>
              {expandedOption === 'opcion3' && (
                <div className="mt-6 pt-6 border-t border-border space-y-4">
                  <div>
                    <h4 className="font-bold text-foreground mb-2">Descripción:</h4>
                    <p className="text-muted-foreground">
                      Hogan Lovells actúa como socio de canal, identificando oportunidades en su red de clientes corporativos y refiriendo a FARVIEW para sesiones estratégicas de alto impacto.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-2">Beneficios:</h4>
                    <ul className="text-muted-foreground space-y-1">
                      <li>✓ Ingresos recurrentes</li>
                      <li>✓ Bajo esfuerzo operativo</li>
                      <li>✓ Mayor valor para clientes</li>
                      <li>✓ Relaciones fortalecidas</li>
                    </ul>
                  </div>

                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Próximos Pasos Section */}
      <section className="section bg-white">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
            Conversemos Sobre el Futuro de <span className="text-primary">Hogan Lovells México</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Exploraremos cómo FARVIEW puede potenciar tu organización y generar valor tangible.
          </p>

        </div>
      </section>

      {/* Conclusiones de la Sesión Section */}
      <section id="conclusiones" className="section bg-secondary/50">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-center">
            Conclusiones de la <span className="text-primary">Sesión</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-12 text-center max-w-3xl mx-auto">
            Resumen de acuerdos y próximos pasos
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column - Conclusiones Clave */}
            <div className="bg-white p-8 rounded-xl border border-border">
              <h3 className="text-2xl font-bold text-foreground mb-6">Conclusiones Clave</h3>
              <textarea
                value={conclusionesData.conclusiones}
                onChange={(e) => handleConclusionesChange('conclusiones', e.target.value)}
                placeholder="Escribe aquí las conclusiones principales de la sesión...\n\nEjemplo:\n• FARVIEW es la solución para alinear equipos en Hogan Lovells\n• Necesitamos FWD Action Rooms para decisiones críticas\n• La anticipación es crítica para prácticas estratégicas\n• Próxima sesión: Definir piloto en una práctica"
                className="w-full h-64 p-4 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none font-sans text-muted-foreground"
              />
            </div>
            
            {/* Right Column - Compromisos y Próximos Pasos */}
            <div className="bg-white p-8 rounded-xl border border-border">
              <h3 className="text-2xl font-bold text-foreground mb-6">Compromisos y Próximos Pasos</h3>
              
              <div className="space-y-6">
                {/* Compromisos */}
                <div>
                  <h4 className="font-bold text-foreground mb-3 text-lg">Compromisos</h4>
                  <div className="space-y-2">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={conclusionesData.compromisos.revisar}
                        onChange={(e) => handleCompromisoChange('revisar', e.target.checked)}
                        className="w-5 h-5 rounded border-border cursor-pointer"
                      />
                      <span className="text-muted-foreground">Hogan Lovells: Revisar propuesta de FARVIEW</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={conclusionesData.compromisos.enviar}
                        onChange={(e) => handleCompromisoChange('enviar', e.target.checked)}
                        className="w-5 h-5 rounded border-border cursor-pointer"
                      />
                      <span className="text-muted-foreground">FARVIEW: Enviar plan de implementación</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={conclusionesData.compromisos.agendar}
                        onChange={(e) => handleCompromisoChange('agendar', e.target.checked)}
                        className="w-5 h-5 rounded border-border cursor-pointer"
                      />
                      <span className="text-muted-foreground">Ambos: Agendar sesión</span>
                    </label>
                  </div>
                </div>
                
                {/* Próximos Pasos */}
                <div>
                  <h4 className="font-bold text-foreground mb-3 text-lg">Próximos Pasos</h4>
                  <textarea
                    value={conclusionesData.proximosPasos}
                    onChange={(e) => handleConclusionesChange('proximosPasos', e.target.value)}
                    placeholder="Escribe los próximos pasos acordados...\n\nEjemplo:\n• Fase 1: Prospectiva\n• Fase 2: Estrategia\n• Fase 3: Alineamiento"
                    className="w-full h-32 p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none font-sans text-sm text-muted-foreground"
                  />
                </div>
                
                {/* Responsables */}
                <div>
                  <h4 className="font-bold text-foreground mb-3 text-lg">Responsables</h4>
                  <textarea
                    value={conclusionesData.responsables}
                    onChange={(e) => handleConclusionesChange('responsables', e.target.value)}
                    placeholder="Asigna responsables para cada tarea...\n\nEjemplo:\n• Prospectiva: [Nombre]\n• Estrategia: [Nombre]\n• Alineamiento: [Nombre]"
                    className="w-full h-32 p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none font-sans text-sm text-muted-foreground"
                  />
                </div>
              </div>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 justify-center mt-12">
            <button onClick={generatePDF} className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-[#b8303a] transition-all duration-200 hover:shadow-lg">
              Descargar Resumen
            </button>
            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-[#b8303a] transition-all duration-200 hover:shadow-lg">
              Enviar por Email
            </button>
            <button onClick={clearConclusiones} className="border-2 border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary/5 transition-all duration-200">
              Limpiar
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">FARVIEW</h3>
              <p className="text-white/70">
                Infraestructura estratégica
              </p>
            </div>
          </div>
          <div className="border-t border-white/20 pt-8 text-center text-white/70">
            <p>&copy; 2026 FARVIEW. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
