import styles from './CardFilme.module.css';

function CardFilme({ titulo, genero, diretor, sinopse, capa }) {
  return (
    <article className={styles.card}>
      <img src={capa} alt={titulo} className={styles.poster} />
      <span className={styles.genero}>{genero}</span>
      <h3 className={styles.titulo}>{titulo}</h3>
      <p className={styles.diretor}>Dir. {diretor}</p>
      <p className={styles.sinopse}>{sinopse}</p>
    </article>
  );
}

export default CardFilme;