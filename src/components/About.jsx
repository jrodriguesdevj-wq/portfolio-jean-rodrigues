import { motion } from "motion/react";

import {
  FiBarChart2,
  FiDatabase,
  FiCpu,
  FiArrowUpRight,
} from "react-icons/fi";

function About() {
  const areas = [
    {
      icon: FiBarChart2,
      number: "01",
      title: "Data Analytics",
      description:
        "Exploração, tratamento e análise de dados para identificar padrões, oportunidades e informações relevantes para o negócio.",
    },
    {
      icon: FiDatabase,
      number: "02",
      title: "Business Intelligence",
      description:
        "Construção de indicadores, dashboards e visualizações que tornam informações complexas mais claras e acionáveis.",
    },
    {
      icon: FiCpu,
      number: "03",
      title: "Automação",
      description:
        "Uso de Python, Power Query e outras ferramentas para reduzir tarefas manuais e tornar processos mais eficientes.",
    },
  ];

  return (
    <section className="about-section" id="about">
      <div className="about-glow"></div>

      <div className="about-container">
        <motion.div
          className="section-heading"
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
            <span>01</span>

            <div></div>

            <p>SOBRE MIM</p>
          </div>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-content"
            initial={{
              opacity: 0,
              x: -40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.25,
            }}
            transition={{
              duration: 0.7,
            }}
          >
            <h2>
              Dados fazem mais sentido
              <span> quando ajudam alguém a decidir.</span>
            </h2>

            <div className="about-text">
              <p>
                Sou Jean Rodrigues, Analista de Controle Interno na Lattine
                Group, com experiência em Análise de Dados e BI na Onet e na
                Enel. Meu foco é transformar informações
                brutas em análises claras, indicadores e controles que apoiem
                decisões de negócio com mais segurança.
              </p>

              <p>
                Trabalho com ferramentas como Power BI, SQL, Python, Excel e
                Power Query, atuando desde o tratamento e organização dos dados
                até a construção de dashboards, análises e automações.
              </p>

              <p>
                Gosto de entender o problema antes de pensar na ferramenta.
                Meu objetivo é construir soluções que sejam úteis, simples de
                interpretar e realmente aplicáveis no dia a dia.
              </p>
            </div>

            <div className="about-tags">
              <span>Análise</span>
              <span>Indicadores</span>
              <span>Dashboards</span>
              <span>Automação</span>
              <span>Controle Interno</span>
              <span>Riscos & Compliance</span>
            </div>

            <a href="#projects" className="about-link">
              Conheça meus projetos
              <FiArrowUpRight />
            </a>
          </motion.div>

          <div className="about-cards">
            {areas.map((area, index) => {
              const Icon = area.icon;

              return (
                <motion.div
                  className="about-card"
                  key={area.title}
                  initial={{
                    opacity: 0,
                    x: 40,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.2,
                  }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.12,
                  }}
                  whileHover={{
                    x: -8,
                  }}
                >
                  <div className="about-card-number">
                    {area.number}
                  </div>

                  <div className="about-card-icon">
                    <Icon />
                  </div>

                  <div className="about-card-content">
                    <h3>{area.title}</h3>

                    <p>{area.description}</p>
                  </div>

                  <FiArrowUpRight className="about-card-arrow" />
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          className="about-process"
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
            duration: 0.7,
          }}
        >
          <div className="process-title">
            <span>MINHA ABORDAGEM</span>
          </div>

          <div className="process-items">
            <div className="process-item">
              <span>01</span>

              <div>
                <strong>Entender</strong>
                <p>Problema e contexto</p>
              </div>
            </div>

            <div className="process-line"></div>

            <div className="process-item">
              <span>02</span>

              <div>
                <strong>Estruturar</strong>
                <p>Dados e informações</p>
              </div>
            </div>

            <div className="process-line"></div>

            <div className="process-item">
              <span>03</span>

              <div>
                <strong>Analisar</strong>
                <p>Padrões e indicadores</p>
              </div>
            </div>

            <div className="process-line"></div>

            <div className="process-item">
              <span>04</span>

              <div>
                <strong>Comunicar</strong>
                <p>Insights e decisões</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;