import {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  AnimatePresence,
  motion,
} from "motion/react";

import {
  FiBriefcase,
  FiChevronLeft,
  FiChevronRight,
  FiPause,
  FiPlay,
} from "react-icons/fi";

import ToolBadge from "./ToolBadge";

import "./Experience.css";

/* Edite aqui para atualizar as experiências.
   A primeira da lista é a que aparece primeiro no carrossel.
   "logo" é opcional: sem ele, aparecem as iniciais em "initials". */
const experiences = [
  {
    company: "Lattine Group",
    initials: "LG",
    role: "Analista de Controle Interno",
    period: "Nov 2026 — Atual · Barueri, SP",
    status: "ATUAL",
    area: "Controle Interno • Vendas",
    description:
      "Acompanhamento e controle de processos internos, com foco na análise de vendas, conferência de informações, identificação de inconsistências e elaboração de relatórios gerenciais.",
    activities: [
      "Análise e monitoramento de indicadores de desempenho.",
      "Controle e validação de dados e informações comerciais.",
      "Identificação de divergências e oportunidades de melhoria nos processos.",
      "Elaboração de relatórios e apresentações para gestores e diretoria.",
      "Excel avançado para análise, cruzamento e tratamento de dados.",
    ],
    technologies: [
      "Excel",
      "Power BI",
      "Power Query",
    ],
    highlights: [
      { value: "Vendas", label: "análise" },
      { value: "Controles", label: "confiabilidade" },
      { value: "Diretoria", label: "relatórios" },
    ],
  },

  {
    company: "Onet Brasil",
    logo: "/logos/Onet.png",
    initials: "ON",
    role: "Analista de Dados",
    period: "Jan 2026 — Jul 2026 · Barueri, SP",
    status: "DATA ANALYTICS",
    area: "Benefícios • Controle Financeiro",
    description:
      "Análise de dados voltada a benefícios corporativos e controle financeiro, com grandes bases de dados, dashboards e análise de custos para apoiar gestão e diretoria na tomada de decisão.",
    activities: [
      "Análise e tratamento de bases com mais de 70 mil registros.",
      "Construção de indicadores e dashboards para acompanhamento gerencial.",
      "Análises de VT, VA, VR, centros de custo, matrículas e variações mensais.",
      "Tratamento, cruzamento e validação de dados com Excel e Power Query.",
      "Desenvolvimento de métricas e análises no Power BI utilizando DAX.",
    ],
    technologies: [
      "Power BI",
      "Excel",
      "Power Query",
      "DAX",
      "SQL",
    ],
    highlights: [
      { value: "70K+", label: "registros" },
      { value: "BI", label: "dashboards" },
      { value: "RH", label: "analytics" },
    ],
  },

  {
    company: "Enel Brasil",
    logo: "/logos/Enel.png",
    initials: "EN",
    role: "Estagiário em Ciência de Dados",
    period: "Jul 2025 — Dez 2025 · São Paulo, SP",
    status: "DATA SCIENCE",
    area: "Data Science • Analytics",
    description:
      "Tratamento, análise exploratória e visualização de dados, construção de indicadores e análises voltadas à identificação de padrões e geração de insights para o negócio.",
    activities: [
      "Tratamento e análise exploratória de dados.",
      "Visualização de dados e construção de indicadores.",
      "Análises para identificação de padrões e geração de insights.",
      "Criação de relatórios e suporte às decisões de negócio.",
    ],
    technologies: [
      "Python",
      "SQL",
      "Excel",
      "Power BI",
    ],
    highlights: [
      { value: "Python", label: "análise" },
      { value: "SQL", label: "consultas" },
      { value: "Dados", label: "negócio" },
    ],
  },
];

const AUTOPLAY_MS = 8000;

const slideVariants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction > 0 ? 80 : -80,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction > 0 ? -80 : 80,
  }),
};

function CompanyLogo({ experience, size = "large" }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`xp-logo xp-logo-${size}`}>
      {experience.logo && !failed ? (
        <img
          src={experience.logo}
          alt={`Logo ${experience.company}`}
          onError={() => setFailed(true)}
        />
      ) : (
        <span>{experience.initials}</span>
      )}
    </div>
  );
}

function Experience() {
  const [[index, direction], setSlide] = useState([0, 0]);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);

  const total = experiences.length;
  const experience = experiences[index];
  const running = !paused && !hovering;

  const goTo = useCallback(
    (next) => {
      setSlide(([current]) => {
        const target = (next + total) % total;
        return [target, target > current ? 1 : -1];
      });
    },
    [total],
  );

  const step = useCallback(
    (delta) => {
      setSlide(([current]) => [
        (current + delta + total) % total,
        delta,
      ]);
    },
    [total],
  );

  useEffect(() => {
    if (!running) return undefined;

    const timer = setTimeout(() => step(1), AUTOPLAY_MS);

    return () => clearTimeout(timer);
  }, [running, index, step]);

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  };

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -60) step(1);
    if (info.offset.x > 60) step(-1);
  };

  return (
    <section className="experience-section" id="experience">
      <div className="experience-glow experience-glow-one"></div>
      <div className="experience-glow experience-glow-two"></div>

      <div className="experience-container">
        <motion.div
          className="experience-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-number">
            <span>03</span>
            <div></div>
            <p>EXPERIÊNCIA</p>
          </div>

          <div className="experience-title-row">
            <div>
              <h2>
                Dados aplicados a
                <span> problemas reais.</span>
              </h2>

              <p>
                Trajetória que une análise de dados, Business
                Intelligence e controle interno, transformando
                informação em decisões mais seguras para o negócio.
              </p>
            </div>

            <div className="experience-title-icon">
              <FiBriefcase />
            </div>
          </div>
        </motion.div>

        <motion.div
          className="xp-carousel"
          role="region"
          aria-roledescription="carrossel"
          aria-label="Experiências profissionais"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          onFocus={() => setHovering(true)}
          onBlur={() => setHovering(false)}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
        >
          <div className="xp-tabs" role="tablist">
            {experiences.map((item, itemIndex) => (
              <button
                key={item.company}
                type="button"
                role="tab"
                aria-selected={itemIndex === index}
                className={`xp-tab ${itemIndex === index ? "active" : ""}`}
                onClick={() => goTo(itemIndex)}
              >
                <CompanyLogo experience={item} size="small" />

                <span className="xp-tab-text">
                  <strong>{item.company}</strong>
                  <small>{item.role}</small>
                </span>

                {itemIndex === index && (
                  <span className="xp-tab-progress">
                    <motion.span
                      key={`${index}-${running}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: running ? 1 : 0 }}
                      transition={{
                        duration: running ? AUTOPLAY_MS / 1000 : 0,
                        ease: "linear",
                      }}
                    />
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="xp-stage">
            <AnimatePresence
              mode="wait"
              initial={false}
              custom={direction}
            >
              <motion.article
                key={experience.company}
                className="xp-slide"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={handleDragEnd}
                aria-roledescription="slide"
                aria-label={`${index + 1} de ${total}: ${experience.company}`}
              >
                <header className="xp-slide-top">
                  <div className="xp-company">
                    <CompanyLogo experience={experience} />

                    <div>
                      <span className="xp-eyebrow">{experience.area}</span>
                      <h3>{experience.company}</h3>
                    </div>
                  </div>

                  <div className="xp-period">
                    <span
                      className={`xp-status ${experience.status === "ATUAL" ? "current" : ""}`}
                    >
                      {experience.status === "ATUAL" && <i></i>}
                      {experience.status}
                    </span>
                    <p>{experience.period}</p>
                  </div>
                </header>

                <div className="xp-slide-grid">
                  <div className="xp-main">
                    <p className="xp-label">POSIÇÃO</p>
                    <h4>{experience.role}</h4>
                    <p className="xp-description">{experience.description}</p>

                    <div className="xp-technologies">
                      {experience.technologies.map((technology) => (
                        <ToolBadge key={technology} name={technology} />
                      ))}
                    </div>
                  </div>

                  <div className="xp-activities">
                    <p className="xp-label">PRINCIPAIS ATUAÇÕES</p>

                    <ul>
                      {experience.activities.map((activity, activityIndex) => (
                        <li key={activity}>
                          <span>{String(activityIndex + 1).padStart(2, "0")}</span>
                          <p>{activity}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <footer className="xp-highlights">
                  {experience.highlights.map((highlight) => (
                    <div key={highlight.label}>
                      <strong>{highlight.value}</strong>
                      <span>{highlight.label}</span>
                    </div>
                  ))}
                </footer>
              </motion.article>
            </AnimatePresence>
          </div>

          <div className="xp-controls">
            <div className="xp-counter">
              <strong>{String(index + 1).padStart(2, "0")}</strong>
              <span>/ {String(total).padStart(2, "0")}</span>
            </div>

            <div className="xp-dots">
              {experiences.map((item, itemIndex) => (
                <button
                  key={item.company}
                  type="button"
                  aria-label={`Ir para ${item.company}`}
                  className={itemIndex === index ? "active" : ""}
                  onClick={() => goTo(itemIndex)}
                />
              ))}
            </div>

            <div className="xp-buttons">
              <button
                type="button"
                onClick={() => setPaused((value) => !value)}
                aria-label={paused ? "Retomar rotação automática" : "Pausar rotação automática"}
              >
                {paused ? <FiPlay /> : <FiPause />}
              </button>

              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Experiência anterior"
              >
                <FiChevronLeft />
              </button>

              <button
                type="button"
                className="xp-next"
                onClick={() => step(1)}
                aria-label="Próxima experiência"
              >
                <FiChevronRight />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Experience;
