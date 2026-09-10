import { motion } from "motion/react";

import {
  FiArrowUpRight,
  FiBriefcase,
  FiTrendingUp,
} from "react-icons/fi";

import ToolBadge from "./ToolBadge";

import "./Experience.css";

function Experience() {
  const experiences = [
    {
      number: "01",

      company: "Onet Brasil",

      logo: "/logos/Onet.png",

      role: "Analista de Dados Jr",

      period: "2026 — Atual",

      status: "ATUAL",

      description:
        "Atuação com análise de dados aplicada a operações de RH e benefícios, transformando grandes bases de informação em indicadores, análises gerenciais e suporte à tomada de decisão.",

      activities: [
        "Análise e tratamento de bases com mais de 70 mil registros.",

        "Construção de indicadores e dashboards para acompanhamento gerencial.",

        "Análises de VT, VA, VR, centros de custo, matrículas e variações mensais.",

        "Tratamento, cruzamento e validação de dados utilizando Excel e Power Query.",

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
        {
          value: "70K+",
          label: "registros",
        },

        {
          value: "BI",
          label: "dashboards",
        },

        {
          value: "RH",
          label: "analytics",
        },
      ],
    },

    {
      number: "02",

      company: "Enel Brasil",

      logo: "/logos/Enel.png",

      role: "Data Science • Estágio",

      period: "Experiência anterior",

      status: "DATA SCIENCE",

      description:
        "Experiência em ambiente corporativo com foco em dados, análise de informações e apoio à construção de soluções orientadas por dados.",

      activities: [
        "Contato com análise e estruturação de dados em ambiente corporativo.",

        "Utilização de ferramentas e conceitos voltados para Data Science.",

        "Apoio na exploração, organização e interpretação de informações.",

        "Desenvolvimento da visão analítica aplicada a problemas de negócio.",
      ],

      technologies: [
        "Python",
        "Pandas",
        "SQL",
        "Data Science",
      ],

      highlights: [
        {
          value: "DATA",
          label: "analysis",
        },

        {
          value: "PY",
          label: "python",
        },

        {
          value: "SQL",
          label: "dados",
        },
      ],
    },
  ];

  return (
    <section
      className="experience-section"
      id="experience"
    >
      <div className="experience-glow experience-glow-one"></div>

      <div className="experience-glow experience-glow-two"></div>

      <div className="experience-container">
        <motion.div
          className="experience-heading"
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
            <span>03</span>

            <div></div>

            <p>EXPERIÊNCIA</p>
          </div>

          <div className="experience-title-row">
            <div>
              <h2>
                Dados aplicados a
                <span>
                  {" "}
                  problemas reais.
                </span>
              </h2>

              <p>
                Minha experiência combina
                análise de dados,
                Business Intelligence e
                entendimento de processos
                para transformar
                informações em suporte
                para decisões.
              </p>
            </div>

            <div className="experience-title-icon">
              <FiBriefcase />
            </div>
          </div>
        </motion.div>

        <div className="experience-timeline">
          <div className="experience-timeline-line"></div>

          {experiences.map(
            (experience, index) => (
              <motion.article
                key={experience.company}
                className="experience-card"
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
                  amount: 0.18,
                }}
                transition={{
                  duration: 0.7,
                  delay:
                    index * 0.12,
                }}
              >
                <div className="experience-marker">
                  <span></span>
                </div>

                <div className="experience-card-top">
                  <div className="experience-card-number">
                    {
                      experience.number
                    }
                  </div>

                  <div className="experience-company">
                    <div className="experience-company-logo">
                      <img
                        src={
                          experience.logo
                        }
                        alt={`Logo ${experience.company}`}
                      />
                    </div>

                    <div className="experience-company-name">
                      <span>
                        EMPRESA
                      </span>

                      <h3>
                        {
                          experience.company
                        }
                      </h3>
                    </div>
                  </div>

                  <div className="experience-period">
                    <span>
                      {
                        experience.status
                      }
                    </span>

                    <p>
                      {
                        experience.period
                      }
                    </p>
                  </div>
                </div>

                <div className="experience-card-grid">
                  <div className="experience-main-content">
                    <p className="experience-label">
                      POSIÇÃO
                    </p>

                    <h4>
                      {
                        experience.role
                      }
                    </h4>

                    <p className="experience-description">
                      {
                        experience.description
                      }
                    </p>

                    <div className="experience-technologies">
                      {experience.technologies.map(
                        (
                          technology,
                        ) => (
                          <ToolBadge
                            key={
                              technology
                            }
                            name={
                              technology
                            }
                          />
                        ),
                      )}
                    </div>
                  </div>

                  <div className="experience-activities">
                    <p className="experience-label">
                      PRINCIPAIS ATUAÇÕES
                    </p>

                    <div className="experience-activity-list">
                      {experience.activities.map(
                        (
                          activity,
                          activityIndex,
                        ) => (
                          <div
                            className="experience-activity"
                            key={activity}
                          >
                            <span>
                              0
                              {activityIndex +
                                1}
                            </span>

                            <p>
                              {
                                activity
                              }
                            </p>
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                </div>

                <div className="experience-card-footer">
                  <div className="experience-highlights">
                    {experience.highlights.map(
                      (
                        highlight,
                      ) => (
                        <div
                          className="experience-highlight"
                          key={
                            highlight.label
                          }
                        >
                          <strong>
                            {
                              highlight.value
                            }
                          </strong>

                          <span>
                            {
                              highlight.label
                            }
                          </span>
                        </div>
                      ),
                    )}
                  </div>

                  <motion.div
                    className="experience-arrow"
                    whileHover={{
                      x: 3,
                      y: -3,
                    }}
                  >
                    <FiArrowUpRight />
                  </motion.div>
                </div>
              </motion.article>
            ),
          )}
        </div>

        <motion.div
          className="experience-footer"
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
            amount: 0.4,
          }}
          transition={{
            duration: 0.7,
          }}
        >
          <div className="experience-footer-line"></div>

          <div className="experience-footer-content">
            <FiTrendingUp />

            <div>
              <span>
                EVOLUÇÃO CONTÍNUA
              </span>

              <p>
                Tecnologia, negócio e
                dados trabalhando juntos.
              </p>
            </div>
          </div>

          <div className="experience-footer-line"></div>
        </motion.div>
      </div>
    </section>
  );
}

export default Experience;