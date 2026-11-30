import CardFilme from '../components/CardFilme';
import styles from './Catalogo.module.css';

import img1 from '../capas/img1.jpg';
import img2 from '../capas/img2.jpg';
import img3 from '../capas/img3.jpg';
import img4 from '../capas/img4.jpg';
import img5 from '../capas/img5.jpg';
import img6 from '../capas/img6.jpg';
import img7 from '../capas/img7.jpg';
import img8 from '../capas/img8.jpg';
import img9 from '../capas/img9.jpg';
import img10 from '../capas/img10.jpg';

function Catalogo() {
  return (
    <section className={styles.pagina}>
      <h1 className={styles.titulo}>Catálogo</h1>
      <p className={styles.subtitulo}>
        Dez filmes marcantes do cinema brasileiro para conhecer ou rever
      </p>

      <div className={styles.gradeFilmes}>
        <CardFilme
          titulo="Deus e o Diabo na Terra do Sol"
          genero="Drama"
          diretor="Glauber Rocha"
          sinopse="No sertão nordestino, o vaqueiro Manuel e sua esposa Rosa fogem da miséria e seguem líderes religiosos e cangaceiros."
          capa={img1}
        />

        <CardFilme
          titulo="O Pagador de Promessas"
          genero="Drama"
          diretor="Anselmo Duarte"
          sinopse="Zé do Burro carrega uma cruz de madeira por quilômetros até Salvador para cumprir uma promessa feita em um terreiro de candomblé."
          capa={img2}
        />

        <CardFilme
          titulo="Terra em Transe"
          genero="Drama Político"
          diretor="Glauber Rocha"
          sinopse="Em um país fictício da América Latina, um poeta e jornalista se envolve nas disputas de poder entre políticos populistas e conservadores."
          capa={img3}
        />

        <CardFilme
          titulo="Eles Não Usam Black-Tie"
          genero="Drama"
          diretor="Leon Hirszman"
          sinopse="Em São Paulo, um jovem operário decide furar uma greve para proteger sua família, entrando em conflito direto com o próprio pai sindicalista."
          capa={img4}
        />

        <CardFilme
          titulo="O Homem do Futuro"
          genero="Ficção Científica / Comédia"
          diretor="Cláudio Torres"
          sinopse="Um cientista brilhante e infeliz constrói acidentalmente uma máquina do tempo e volta ao passado para tentar reconquistar seu grande amor."
          capa={img5}
        />

        <CardFilme
          titulo="Reflexões de um Liquidificador"
          genero="Comédia / Fantasia"
          diretor="André Klotzel"
          sinopse="A rotina de uma dona de casa muda completamente quando seu velho liquidificador ganha vida própria e passa a dar conselhos sobre sua vida."
          capa={img6}
        />

        <CardFilme
          titulo="Carandiru"
          genero="Drama"
          diretor="Hector Babenco"
          sinopse="Um médico realiza um trabalho de prevenção ao HIV na maior casa de detenção da América Latina e conhece de perto a realidade dos detentos."
          capa={img7}
        />

        <CardFilme
          titulo="Que Horas Ela Volta?"
          genero="Drama"
          diretor="Anna Muylaert"
          sinopse="Val trabalha há anos como empregada doméstica em São Paulo até a chegada de sua filha Jéssica, que questiona as barreiras sociais dentro da casa."
          capa={img8}
        />

        <CardFilme
          titulo="Estômago"
          genero="Drama / Comédia"
          diretor="Marcos Jorge"
          sinopse="Raimundo Nonato chega à cidade grande sem dinheiro, descobre um talento extraordinário para a culinária e usa a comida para conquistar poder."
          capa={img9}
        />

        <CardFilme
          titulo="O Auto da Compadecida"
          genero="Comédia"
          diretor="Guel Arraes"
          sinopse="As aventuras de João Grilo e Chicó no sertão nordestino, enfrentando o cangaceiro Severino e o julgamento final."
          capa={img10}
        />
      </div>
    </section>
  );
}

export default Catalogo;