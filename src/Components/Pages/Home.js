import LinkButton from '../Layout/LinkButton';
import styles from './Home.module.css';
import logo from "../img/logo.png";


function Home(){

    return(
        <section className={styles.home_container}>
            <h1>Bem-Vindo ao <span>Costs</span></h1>
            <p>Comece a gerenciar os seus projectos agora mesmo!</p>
            <LinkButton to="/newproject" text ="Criar projectos"></LinkButton>
            <img src={logo} alt="costs"/>
        </section>
    )
}
 export default Home;