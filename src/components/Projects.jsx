import { motion } from "motion/react";

import {
  FiArrowUpRight,
  FiBarChart2,
  FiDatabase,
  FiGithub,
  FiLayers,
  FiShield,
  FiTrendingUp,
  FiUsers,
} from "react-icons/fi";

function Projects() {
  const nexusGithub =
    "https://github.com/jrodriguesdevj-wq/nexus-analytics";

  const secondaryProjects = [
    {
      number: "02",
      icon: FiShield,
      category: "MACHINE LEARNING",
      title: "Detecção de Fraudes",
      description:
        "Projeto de análise e identificação de padrões suspeitos em dados, utilizando técnicas de tratamento, exploração e Machine Learning.",
      technologies: ["Python", "Pandas", "Scikit-learn", "EDA"],
      status: "Machine Learning",
      githubUrl:
        "https://github.com/jrodriguesdevj-wq/deteccao-fraudes-transacoes",
    },
    {
      number: "03",
      icon: FiBarChart2,
      category: "DATA ANALYSIS",
      title: "Análise Mega-Sena",
      description:
        "Análise exploratória de dados históricos para identificar distribuições, frequências, padrões e produzir visualizações interpretáveis.",
      technologies: [
        "Python",
        "Pandas",
        "Matplotlib",
        "Análise Exploratória",
      ],
      status: "Data Analysis",
      githubUrl: null,
    },
  ];

  return (
    <section className="projects-section" id="projects">
      <div className="projects-glow projects-glow-one"></div>
      <div className="projects-glow projects-glow-two"></div>

      <div className="projects-container">
        <motion.div
          className="projects-heading"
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
            <span>02</span>

            <div></div>

            <p>PROJETOS</p>
          </div>

          <div className="projects-title-row">
            <div>
              <h2>
                Projetos que transformam
                <span> dados em solução.</span>
              </h2>

              <p>
                Alguns dos projetos que desenvolvi aplicando análise de dados,
                Business Intelligence, automação e desenvolvimento de sistemas.
              </p>
            </div>

            <div className="projects-counter">
              <strong>03</strong>
              <span>projetos em destaque</span>
            </div>
          </div>
        </motion.div>

        {/* =========================
            NEXUS ANALYTICS
        ========================= */}

        <motion.article
          className="featured-project"
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.15,
          }}
          transition={{
            duration: 0.75,
          }}
        >
          <div className="featured-project-content">
            <div className="project-top-line">
              <div className="project-index">
                <span>01</span>
                PROJETO PRINCIPAL
              </div>

              <span className="project-status">
                <span></span>
                Full Stack Analytics
              </span>
            </div>

            <div className="featured-project-text">
              <p className="project-category">
                ANALYTICS • SAAS • AUTOMAÇÃO
              </p>

              <h3>Nexus Analytics</h3>

              <p className="project-description">
                Plataforma de Analytics desenvolvida para transformar dados
                empresariais em indicadores, análises e informações úteis para
                tomada de decisão.
              </p>

              <p className="project-description project-description-secondary">
                O sistema reúne importação de bases, processamento de dados,
                autenticação, controle de usuários, equipes e recursos de
                comunicação em uma única aplicação.
              </p>

              <div className="project-technologies">
                <span>Python</span>
                <span>FastAPI</span>
                <span>Pandas</span>
                <span>SQLAlchemy</span>
                <span>JWT</span>
              </div>

              <div className="project-highlights">
                <div>
                  <FiDatabase />

                  <span>
                    <strong>Importação</strong>
                    CSV & XLSX
                  </span>
                </div>

                <div>
                  <FiUsers />

                  <span>
                    <strong>Multiusuário</strong>
                    Acesso controlado
                  </span>
                </div>

                <div>
                  <FiShield />

                  <span>
                    <strong>Autenticação</strong>
                    JWT & permissões
                  </span>
                </div>
              </div>

              <div className="project-actions">
                <a
                  href={nexusGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-primary-button"
                >
                  Ver projeto
                  <FiArrowUpRight />
                </a>

                <a
                  href={nexusGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-github-button"
                >
                  <FiGithub />
                  GitHub
                </a>
              </div>
            </div>
          </div>

          {/* MOCKUP DO NEXUS */}

          <div className="nexus-preview">
            <div className="nexus-window">
              <div className="nexus-window-header">
                <div className="window-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

                <div className="window-title">
                  nexus.analytics
                </div>

                <span className="window-status">
                  ONLINE
                </span>
              </div>

              <div className="nexus-interface">
                <aside className="nexus-sidebar">
                  <div className="nexus-logo">
                    N
                  </div>

                  <div className="nexus-menu">
                    <span className="active">
                      <FiBarChart2 />
                    </span>

                    <span>
                      <FiDatabase />
                    </span>

                    <span>
                      <FiUsers />
                    </span>

                    <span>
                      <FiLayers />
                    </span>
                  </div>
                </aside>

                <div className="nexus-dashboard">
                  <div className="nexus-dashboard-heading">
                    <div>
                      <small>DASHBOARD</small>
                      <strong>Visão Geral</strong>
                    </div>

                    <div className="nexus-avatar">
                      JR
                    </div>
                  </div>

                  <div className="nexus-kpis">
                    <div>
                      <small>Registros</small>
                      <strong>5.9K</strong>
                      <span>+12.4%</span>
                    </div>

                    <div>
                      <small>Usuários</small>
                      <strong>24</strong>
                      <span>Ativos</span>
                    </div>

                    <div>
                      <small>Performance</small>
                      <strong>94%</strong>
                      <span>+8.1%</span>
                    </div>
                  </div>

                  <div className="nexus-chart">
                    <div className="nexus-chart-heading">
                      <div>
                        <small>ANÁLISE</small>
                        <strong>Performance mensal</strong>
                      </div>

                      <FiTrendingUp />
                    </div>

                    <div className="nexus-chart-bars">
                      <span style={{ height: "35%" }}></span>
                      <span style={{ height: "52%" }}></span>
                      <span style={{ height: "45%" }}></span>
                      <span style={{ height: "68%" }}></span>
                      <span style={{ height: "58%" }}></span>
                      <span style={{ height: "82%" }}></span>
                      <span style={{ height: "94%" }}></span>
                    </div>
                  </div>

                  <div className="nexus-bottom">
                    <div>
                      <span className="nexus-green-dot"></span>
                      API operacional
                    </div>

                    <span>
                      Última atualização agora
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              className="nexus-floating-info nexus-floating-one"
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <FiDatabase />

              <div>
                <small>PROCESSAMENTO</small>
                <strong>Dados integrados</strong>
              </div>
            </motion.div>

            <motion.div
              className="nexus-floating-info nexus-floating-two"
              animate={{
                y: [0, 8, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <FiTrendingUp />

              <div>
                <small>ANALYTICS</small>
                <strong>Insights em tempo real</strong>
              </div>
            </motion.div>
          </div>
        </motion.article>

        {/* =========================
            PROJETOS SECUNDÁRIOS
        ========================= */}

        <div className="secondary-projects">
          {secondaryProjects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                className="secondary-project-card"
                key={project.title}
                initial={{
                  opacity: 0,
                  y: 40,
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
                  duration: 0.65,
                  delay: index * 0.12,
                }}
              >
                <div className="secondary-project-header">
                  <span className="secondary-project-number">
                    {project.number}
                  </span>

                  <div className="secondary-project-icon">
                    <Icon />
                  </div>
                </div>

                <p className="secondary-project-category">
                  {project.category}
                </p>

                <h3>{project.title}</h3>

                <p className="secondary-project-description">
                  {project.description}
                </p>

                <div className="secondary-project-tech">
                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="secondary-project-footer">
                  <span>{project.status}</span>

                  {project.githubUrl && (
                    <div>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Abrir GitHub do projeto ${project.title}`}
                      >
                        <FiGithub />
                      </a>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Abrir projeto ${project.title}`}
                      >
                        <FiArrowUpRight />
                      </a>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;