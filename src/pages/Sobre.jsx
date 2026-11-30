import styles from './Sobre.module.css';

function Sobre() {
  return (
    <section className={styles.pagina}>
      <h1 className={styles.titulo}>Sobre o Projeto</h1>
      <p className={styles.texto}>
        Esta aplicação web foi desenvolvida como avaliação prática da disciplina de Laboratório de Desenvolvimento Web.
      </p>
      <p className={styles.texto}>
        O sistema aplica o conceito de Single Page Application (SPA) usando React Router para navegação sem recarregamento, componentes reutilizáveis com Props e estilização isolada com CSS Modules.
      </p>
    </section>
  );
}

export default Sobre;