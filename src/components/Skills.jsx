import { motion } from "motion/react";

import {
  FiBarChart2,
  FiCode,
  FiCpu,
  FiDatabase,
  FiGitBranch,
  FiLayers,
  FiRefreshCw,
  FiTerminal,
  FiTool,
} from "react-icons/fi";

import "./Skills.css";

function Skills() {
  const categories = [
    {
      number: "01",
      title: "Dados & BI",
      description:
        "Ferramentas para análise, tratamento, modelagem e visualização de dados.",
      icon: FiBarChart2,

      technologies: [
        {
          name: "Power BI",
          code: "BI",
          description: "Dashboards & indicadores",
          icon: FiBarChart2,
        },
        {
          name: "Excel",
          code: "XL",
          description: "Análise & tratamento",
          icon: FiLayers,
        },
        {
          name: "Power Query",
          code: "PQ",
          description: "ETL & transformação",
          icon: FiRefreshCw,
        },
        {
          name: "DAX",
          code: "DAX",
          description: "Métricas & cálculos",
          icon: FiCode,
        },
      ],
    },

    {
      number: "02",
      title: "Programação & Dados",
      description:
        "Tecnologias utilizadas para consultar, processar, automatizar e analisar dados.",
      icon: FiDatabase,

      technologies: [
        {
          name: "Python",
          code: "PY",
          description: "Análise & automação",
          icon: FiTerminal,
        },
        {
          name: "SQL",
          code: "SQL",
          description: "Consultas & bancos de dados",
          icon: FiDatabase,
        },
        {
          name: "Pandas",
          code: "PD",
          description: "Manipulação de dados",
          icon: FiLayers,
        },
      ],
    },

    {
      number: "03",
      title: "Desenvolvimento",
      description:
        "Tecnologias que complementam meus projetos de dados e aplicações.",
      icon: FiCode,

      technologies: [
        {
          name: "FastAPI",
          code: "API",
          description: "APIs com Python",
          icon: FiCpu,
        },
        {
          name: "JavaScript",
          code: "JS",
          description: "Desenvolvimento web",
          icon: FiCode,
        },
        {
          name: "Java",
          code: "JV",
          description: "Backend & lógica",
          icon: FiTerminal,
        },
      ],
    },

    {
      number: "04",
      title: "Ferramentas",
      description:
        "Ferramentas utilizadas para desenvolvimento, versionamento e organização de projetos.",
      icon: FiTool,

      technologies: [
        {
          name: "Git",
          code: "GIT",
          description: "Versionamento",
          icon: FiGitBranch,
        },
        {
          name: "GitHub",
          code: "GH",
          description: "Repositórios & projetos",
          icon: FiGitBranch,
        },
        {
          name: "VS Code",
          code: "VS",
          description: "Ambiente de desenvolvimento",
          icon: FiCode,
        },
      ],
    },
  ];

  return (
    <section className="skills-section" id="skills">
      <div className="skills-background-grid"></div>

      <div className="skills-glow skills-glow-left"></div>
      <div className="skills-glow skills-glow-right"></div>

      <div className="skills-container">
        {/* CABEÇALHO */}

        <motion.div
          className="skills-heading"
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
            <span>05</span>

            <div></div>

            <p>TECNOLOGIAS</p>
          </div>

          <div className="skills-title-row">
            <div>
              <h2>
                Minha stack para
                <span> transformar dados.</span>
              </h2>

              <p>
                Ferramentas que utilizo para analisar informações,
                construir dashboards, automatizar processos e
                desenvolver soluções orientadas por dados.
              </p>
            </div>

            <div className="skills-title-icon">
              <FiCpu />
            </div>
          </div>
        </motion.div>

        {/* CATEGORIAS */}

        <div className="skills-categories">
          {categories.map((category, categoryIndex) => {
            const CategoryIcon = category.icon;

            return (
              <motion.article
                className="skills-category"
                key={category.title}
                initial={{
                  opacity: 0,
                  y: 35,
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
                  duration: 0.6,
                  delay: categoryIndex * 0.08,
                }}
              >
                <div className="skills-category-header">
                  <div className="skills-category-number">
                    {category.number}
                  </div>

                  <div className="skills-category-icon">
                    <CategoryIcon />
                  </div>

                  <div className="skills-category-title">
                    <h3>{category.title}</h3>

                    <p>{category.description}</p>
                  </div>
                </div>

                <div className="skills-tools">
                  {category.technologies.map(
                    (technology, technologyIndex) => {
                      const TechnologyIcon =
                        technology.icon;

                      return (
                        <motion.div
                          className="skills-tool"
                          key={technology.name}
                          initial={{
                            opacity: 0,
                            scale: 0.96,
                          }}
                          whileInView={{
                            opacity: 1,
                            scale: 1,
                          }}
                          viewport={{
                            once: true,
                          }}
                          transition={{
                            duration: 0.4,
                            delay:
                              categoryIndex * 0.05 +
                              technologyIndex * 0.04,
                          }}
                          whileHover={{
                            y: -5,
                          }}
                        >
                          <div className="skills-tool-top">
                            <div className="skills-tool-code">
                              {technology.code}
                            </div>

                            <div className="skills-tool-icon">
                              <TechnologyIcon />
                            </div>
                          </div>

                          <div className="skills-tool-info">
                            <strong>
                              {technology.name}
                            </strong>

                            <span>
                              {technology.description}
                            </span>
                          </div>

                          <div className="skills-tool-bottom">
                            <span></span>
                          </div>
                        </motion.div>
                      );
                    }
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* FOOTER */}

        <motion.div
          className="skills-footer"
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.5,
          }}
          transition={{
            duration: 0.6,
          }}
        >
          <div className="skills-footer-icon">
            <FiDatabase />
          </div>

          <div>
            <span>STACK EM EVOLUÇÃO</span>

            <p>
              Dados, tecnologia e Inteligência Artificial
              fazem parte do meu desenvolvimento contínuo.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;