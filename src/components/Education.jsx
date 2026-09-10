import { motion } from "motion/react";

import {
  FiBarChart2,
  FiBookOpen,
  FiCpu,
  FiDatabase,
  FiLayers,
  FiTrendingUp,
} from "react-icons/fi";

import "./Education.css";

function Education() {
  const focuses = [
    {
      name: "Big Data",
      description: "Grandes volumes de dados",
      icon: FiDatabase,
    },
    {
      name: "Data Analytics",
      description: "Análise e interpretação",
      icon: FiBarChart2,
    },
    {
      name: "Inteligência Artificial",
      description: "IA aplicada a dados",
      icon: FiCpu,
    },
    {
      name: "Ciência de Dados",
      description: "Dados, modelos e negócio",
      icon: FiTrendingUp,
    },
  ];

  return (
    <section className="education-section" id="education">
      <div className="education-glow education-glow-one"></div>
      <div className="education-glow education-glow-two"></div>

      <div className="education-container">
        {/* CABEÇALHO */}

        <motion.div
          className="education-heading"
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.6,
          }}
        >
          <div className="section-number">
            <span>04</span>

            <div></div>

            <p>FORMAÇÃO</p>
          </div>

          <div className="education-title-row">
            <div>
              <h2>
                Formação direcionada ao
                <span> futuro dos dados.</span>
              </h2>

              <p>
                Desenvolvimento acadêmico focado em Big Data,
                Inteligência Analítica, Ciência de Dados e
                Inteligência Artificial aplicada a problemas reais.
              </p>
            </div>

            <div className="education-title-icon">
              <FiBookOpen />
            </div>
          </div>
        </motion.div>

        {/* CARD PRINCIPAL */}

        <motion.article
          className="education-card"
          initial={{
            opacity: 0,
            y: 45,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.7,
          }}
        >
          <div className="education-card-top">
            <div className="education-university">
              <div className="education-logo">
                <img
                  src="/logos/SaoJudas.png"
                  alt="Universidade São Judas Tadeu"
                />
              </div>

              <div className="education-university-info">
                <span>INSTITUIÇÃO</span>

                <h3>Universidade São Judas Tadeu</h3>

                <p>USJT</p>
              </div>
            </div>

            <div className="education-status">
              <span className="education-status-dot"></span>

              EM ANDAMENTO
            </div>
          </div>

          <div className="education-divider"></div>

          <div className="education-content">
            <div className="education-course">
              <span className="education-label">
                GRADUAÇÃO
              </span>

              <h4>
                Tecnologia em Big Data e
                Inteligência Analítica
              </h4>

              <div className="education-type">
                <FiLayers />

                <span>
                  Curso Superior de Tecnologia
                </span>
              </div>

              <p className="education-description">
                Formação voltada ao desenvolvimento de
                competências em análise de dados, inteligência
                analítica, programação e aplicação de tecnologias
                orientadas por dados para resolução de problemas
                de negócio.
              </p>
            </div>

            <div className="education-side-info">
              <span className="education-label">
                DIRECIONAMENTO
              </span>

              <div className="education-side-box">
                <strong>DATA</strong>

                <div>
                  <span>Analytics</span>
                  <p>Business Intelligence</p>
                </div>
              </div>

              <div className="education-side-box">
                <strong>AI</strong>

                <div>
                  <span>Inteligência Artificial</span>
                  <p>Aplicações orientadas por dados</p>
                </div>
              </div>
            </div>
          </div>

          {/* ÁREAS DE FOCO */}

          <div className="education-focus">
            <div className="education-focus-header">
              <span className="education-label">
                ÁREAS DE FOCO
              </span>

              <div></div>
            </div>

            <div className="education-focus-grid">
              {focuses.map((focus, index) => {
                const Icon = focus.icon;

                return (
                  <motion.div
                    className="education-focus-card"
                    key={focus.name}
                    initial={{
                      opacity: 0,
                      y: 20,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.08,
                    }}
                    whileHover={{
                      y: -5,
                    }}
                  >
                    <div className="education-focus-icon">
                      <Icon />
                    </div>

                    <div>
                      <strong>{focus.name}</strong>

                      <span>{focus.description}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* RODAPÉ */}

          <div className="education-card-footer">
            <div>
              <span>FORMAÇÃO</span>

              <strong>Graduação Tecnológica</strong>
            </div>

            <div className="education-footer-line"></div>

            <div>
              <span>FOCO</span>

              <strong>Dados & Inteligência</strong>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}

export default Education;