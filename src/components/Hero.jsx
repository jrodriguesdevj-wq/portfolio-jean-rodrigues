import {
  useEffect,
  useState,
} from "react";

import {
  AnimatePresence,
  motion,
} from "motion/react";

import {
  FiArrowRight,
  FiBarChart2,
  FiCode,
  FiDatabase,
  FiRefreshCw,
} from "react-icons/fi";

import jeanImage from "../assets/jean.png";

import ToolBadge from "./ToolBadge";

const technologies = [
  "Power BI",
  "Python",
  "SQL",
  "Excel",
  "Power Query",
];

const cards = [
  {
    title: "Power BI",
    description:
      "Dashboards & indicadores",
    icon: FiBarChart2,
  },

  {
    title: "SQL",
    description:
      "Consultas & modelagem",
    icon: FiDatabase,
  },

  {
    title: "Python",
    description:
      "Análise & automação",
    icon: FiCode,
  },

  {
    title: "Power Query",
    description:
      "ETL & tratamento de dados",
    icon: FiRefreshCw,
  },
];

function Hero() {
  const [
    currentCard,
    setCurrentCard,
  ] = useState(0);

  useEffect(() => {
    const interval =
      setInterval(() => {
        setCurrentCard(
          (current) =>
            (current + 1) %
            cards.length,
        );
      }, 2800);

    return () =>
      clearInterval(interval);
  }, []);

  const CurrentIcon =
    cards[currentCard].icon;

  return (
    <section
      className="hero"
      id="home"
    >
      <div className="hero-glow hero-glow-1"></div>

      <div className="hero-glow hero-glow-2"></div>

      <div className="hero-container">
        <motion.div
          className="hero-content"
          initial={{
            opacity: 0,
            x: -40,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.8,
          }}
        >
          <motion.div
            className="availability"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 0.3,
            }}
          >
            <span className="availability-dot"></span>

            Disponível para novas oportunidades
          </motion.div>

          <p className="hero-role">
            ANALISTA DE DADOS & BI
          </p>

          <h1>
            Transformando
            <span> dados </span>
            em decisões.
          </h1>

          <p className="hero-description">
            Desenvolvo análises,
            dashboards e soluções
            orientadas por dados para
            transformar informações
            complexas em insights claros,
            estratégicos e aplicáveis ao
            negócio.
          </p>

          <div className="technology-list">
            {technologies.map(
              (technology) => (
                <ToolBadge
                  key={technology}
                  name={technology}
                />
              ),
            )}
          </div>

          <div className="hero-actions">
            <a
              href="#projects"
              className="primary-button"
            >
              Ver projetos

              <FiArrowRight />
            </a>

            <a
              href="#about"
              className="secondary-button"
            >
              Conheça meu trabalho
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-photo-wrapper"
          initial={{
            opacity: 0,
            x: 50,
            scale: 0.95,
          }}
          animate={{
            opacity: 1,
            x: 0,
            scale: 1,
          }}
          transition={{
            duration: 0.9,
            delay: 0.2,
          }}
        >
          <div className="photo-glow"></div>

          <div className="hero-photo-card">
            <img
              src={jeanImage}
              alt="Jean Rodrigues"
              className="hero-photo"
            />

            <div className="photo-overlay"></div>

            <div className="photo-scan"></div>
          </div>

          <motion.div
            className="floating-tech-card"
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentCard}
                className="floating-tech-content"
                initial={{
                  opacity: 0,
                  y: 15,
                  filter: "blur(5px)",
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                }}
                exit={{
                  opacity: 0,
                  y: -15,
                  filter: "blur(5px)",
                }}
                transition={{
                  duration: 0.35,
                }}
              >
                <div className="floating-tech-icon">
                  <CurrentIcon />
                </div>

                <div className="floating-tech-text">
                  <span>
                    TECNOLOGIA
                  </span>

                  <strong>
                    {
                      cards[
                        currentCard
                      ].title
                    }
                  </strong>

                  <p>
                    {
                      cards[
                        currentCard
                      ].description
                    }
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="floating-progress">
              {cards.map(
                (card, index) => (
                  <span
                    key={card.title}
                    className={
                      index ===
                      currentCard
                        ? "active"
                        : ""
                    }
                  ></span>
                ),
              )}
            </div>
          </motion.div>

          <motion.div
            className="mini-card mini-card-top"
            animate={{
              y: [0, 8, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <span className="mini-card-dot"></span>

            <div>
              <small>FOCO</small>

              <strong>
                Data Analytics
              </strong>
            </div>
          </motion.div>

          <div className="photo-detail photo-detail-one"></div>

          <div className="photo-detail photo-detail-two"></div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;