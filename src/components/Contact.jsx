import { motion } from "motion/react";

import {
  FiArrowUpRight,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMessageCircle,
  FiSend,
} from "react-icons/fi";

import "./Contact.css";

function Contact() {
  const linkedinUrl =
    "https://www.linkedin.com/in/jean-developerjava/";

  const githubUrl =
    "https://github.com/jrodriguesdevj-wq";

  const email =
    "jrodriguesdevj@gmail.com";

  const emailUrl =
    `mailto:${email}`;

  const curriculumUrl =
    "/curriculo-jean-rodrigues.pdf";

  const contacts = [
    {
      title: "LinkedIn",
      subtitle: "Perfil profissional",
      description:
        "Experiência, projetos, certificações e trajetória profissional.",
      icon: FiLinkedin,
      link: linkedinUrl,
      external: true,
    },

    {
      title: "GitHub",
      subtitle: "Projetos & código",
      description:
        "Repositórios, aplicações, análises e projetos desenvolvidos.",
      icon: FiGithub,
      link: githubUrl,
      external: true,
    },

    {
      title: "E-mail",
      subtitle: "Contato direto",
      description: email,
      icon: FiMail,
      link: emailUrl,
      external: false,
    },
  ];

  return (
    <section
      className="contact-section"
      id="contact"
    >
      <div className="contact-grid-background"></div>

      <div className="contact-glow contact-glow-one"></div>

      <div className="contact-glow contact-glow-two"></div>

      <div className="contact-container">
        <motion.div
          className="contact-heading"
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
            <span>06</span>

            <div></div>

            <p>CONTATO</p>
          </div>

          <div className="contact-title-row">
            <div>
              <h2>
                Vamos transformar
                <span> dados em resultado?</span>
              </h2>

              <p>
                Estou aberto a novas oportunidades,
                projetos e conexões profissionais nas
                áreas de Dados, Business Intelligence
                e Tecnologia.
              </p>
            </div>

            <div className="contact-title-icon">
              <FiMessageCircle />
            </div>
          </div>
        </motion.div>

        <motion.div
          className="contact-main-card"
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
            duration: 0.7,
          }}
        >
          <div className="contact-main-glow"></div>

          <div className="contact-main-content">
            <div className="contact-status">
              <span></span>

              DISPONÍVEL PARA OPORTUNIDADES
            </div>

            <h3>
              Dados contam histórias.
              <br />

              <span>
                Vamos construir a próxima?
              </span>
            </h3>

            <p>
              Se você procura alguém com visão analítica,
              conhecimento técnico e interesse em transformar
              informação em solução, podemos conversar.
            </p>

            <div className="contact-main-actions">
              <a
                href={emailUrl}
                className="contact-primary-button"
              >
                <FiSend />

                Entrar em contato

                <FiArrowUpRight />
              </a>

              <a
                href={curriculumUrl}
                className="contact-secondary-button"
                download="curriculo-jean-rodrigues.pdf"
              >
                <FiDownload />

                Currículo
              </a>
            </div>
          </div>

          <div className="contact-main-visual">
            <div className="contact-data-circle">
              <div className="contact-circle-one"></div>

              <div className="contact-circle-two"></div>

              <div className="contact-circle-three"></div>

              <div className="contact-circle-center">
                <span>DATA</span>

                <strong>&</strong>

                <span>BI</span>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="contact-cards">
          {contacts.map((contact, index) => {
            const Icon = contact.icon;

            return (
              <motion.a
                href={contact.link}
                target={
                  contact.external
                    ? "_blank"
                    : undefined
                }
                rel={
                  contact.external
                    ? "noopener noreferrer"
                    : undefined
                }
                className="contact-card"
                key={contact.title}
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
                  duration: 0.55,
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -6,
                }}
              >
                <div className="contact-card-top">
                  <div className="contact-card-icon">
                    <Icon />
                  </div>

                  <FiArrowUpRight className="contact-card-arrow" />
                </div>

                <div className="contact-card-content">
                  <span>
                    {contact.subtitle}
                  </span>

                  <strong>
                    {contact.title}
                  </strong>

                  <p>
                    {contact.description}
                  </p>
                </div>

                <div className="contact-card-line"></div>
              </motion.a>
            );
          })}
        </div>

        <motion.footer
          className="portfolio-footer"
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
          }}
        >
          <div className="portfolio-footer-line"></div>

          <div className="portfolio-footer-content">
            <div>
              <strong>
                Jean Rodrigues
              </strong>

              <span>
                Analista de Dados & BI
              </span>
            </div>

            <p>
              Desenvolvido com foco em dados,
              tecnologia e evolução contínua.
            </p>

            <a href="#home">
              VOLTAR AO TOPO

              <FiArrowUpRight />
            </a>
          </div>
        </motion.footer>
      </div>
    </section>
  );
}

export default Contact;