import { Link } from 'react-router-dom';
import styles from './BarraTopo.module.css';

function BarraTopo() {
  return (
    <header className={styles.topo}>
      <span className={styles.nomeSite}>Cinema Nacional</span>
      <nav className={styles.menu}>
        <Link to="/" className={styles.itemMenu}>Início</Link>
        <Link to="/catalogo" className={styles.itemMenu}>Catálogo</Link>
        <Link to="/sobre" className={styles.itemMenu}>Sobre</Link>
      </nav>
    </header>
  );
}

export default BarraTopo;