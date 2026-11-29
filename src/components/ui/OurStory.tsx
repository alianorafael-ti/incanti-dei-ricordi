"use client";

import { useState } from "react";
import { BookOpen, ArrowRight } from "lucide-react";
import Modal from "./Modal";
import styles from "./OurStory.module.css";

export default function OurStory() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="nossa-historia" className={styles.section}>
      <div className={styles.container}>

        <div className={styles.ornament} aria-hidden="true">
          <span />
          <b>⚜</b>
          <span />
        </div>

        <h2 className={styles.title} lang="it">
          La nostra storia
        </h2>

        <p className={styles.subtitle}>
          Nossa história.
        </p>

        <div className={styles.teaser}>
          <h3>
            Tudo começou com uma lembrança...
          </h3>

          <p>
            Uma tradição de infância, uma homenagem
            de gratidão e o desejo de transformar
            sentimentos em memórias inesquecíveis.
          </p>

          <button
            type="button"
            className={styles.storyButton}
            onClick={() => setIsOpen(true)}
            aria-haspopup="dialog"
          >
            <BookOpen size={20} aria-hidden="true" />

            Conheça nossa história

            <ArrowRight size={18} aria-hidden="true" />
          </button>

          <p className={styles.teaserSignature} lang="it">
            Emozioni che restano.
          </p>
        </div>

        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="La nostra storia"
          titleLang="it"
        >
          <article className={styles.letter}>

            <h3 className={styles.introduction}>
              Tudo começou com uma lembrança...
            </h3>

            <div className={styles.narrative}>
              <p>
                A Incanto dei Ricordi nasceu de uma
                lembrança de infância.
              </p>

              <p>
                Em minha família, havia uma tradição muito
                especial: a troca de cartões de Natal.
                Irmãos, primos, tios, pai e mãe
                compartilhavam mensagens de carinho.
                Eram pequenos gestos, mas carregados de
                sentimentos que o tempo não conseguiu apagar.
              </p>

              <p>
                Anos mais tarde, durante uma oficina de
                criação e troca de mensagens promovida
                pelos psicólogos de um grupo de autoajuda
                no Mackenzie, reencontrei aquelas lembranças.
                A experiência me emocionou e me fez
                compartilhar com o grupo um pouco daquela
                antiga tradição familiar.
              </p>

              <p>
                Foi desse reencontro com o passado que
                surgiu o desejo de criar um cartão virtual
                em homenagem aos meus professores, como
                expressão de carinho, reconhecimento
                e gratidão.
              </p>

              <p>
                O que começou como uma homenagem pessoal
                revelou uma possibilidade maior: oferecer
                a outras pessoas a oportunidade de
                expressar seus sentimentos de maneira
                igualmente especial.
              </p>

              <p>
                Assim nasceu a{" "}
                <strong>
                  Incanto dei Ricordi by Click Simples
                </strong>
                , unindo arte, sensibilidade e tecnologia
                para transformar histórias, sentimentos
                e lembranças em experiências digitais.
              </p>

              <p>
                Os cartões de papel da minha infância
                deram lugar à tecnologia, mas sua essência
                permanece a mesma: fazer alguém sentir
                o quanto é importante.
              </p>
            </div>

            <div className={styles.signature}>
              <p lang="it">Emozioni che restano.</p>

              <span>Sentimentos que permanecem.</span>
            </div>

          </article>
        </Modal>

      </div>
    </section>
  );
}