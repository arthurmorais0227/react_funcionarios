import styles from '../components/CardFuncionario.module.css'

function Card({ nome="Não Encontrado", cargo="Não encontrado",  dataAdmissao="Data não encontrada", foto  }) {
  return (
    <>
      <div className={styles.card}>
        <img className={styles["foto"]} src={foto}></img>
        <h2 className={styles["nome"]}>{nome}</h2>
        <p className={styles["texto"]}>{cargo}</p>
        <p className={styles["texto"]}>{dataAdmissao}</p>
      </div>
    </>
  );
}

export default Card;