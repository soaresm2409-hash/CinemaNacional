import { Link } from 'react-router-dom';
import styles from './Home.module.css';
import bannerHome from '../capas/banner.jpg';

function Home() {
  return (
    <section className={styles.pagina}>
      <h1 className={styles.titulo}>Início do Projeto</h1>
      <p className={styles.descricao}>
        Bem-vindo ao catálogo Cinema Nacional. Aqui você encontra uma seleção simples de grandes obras do cinema brasileiro, organizadas em uma aplicação SPA com React.
      </p>

      <img src={bannerHome} alt="Cinema Nacional" className={styles.imagemHome} />

      <Link to="/catalogo" className={styles.botao}>
        Acessar Catálogo
      </Link>
    </section>
  );
}

export default Home;