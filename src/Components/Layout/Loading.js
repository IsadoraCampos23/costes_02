import loading04 from "../img/loading04.gif"
import styles from "./Loading.module.css";



function Loading(){
    return(
        <div className={styles.loader_container}>
            <img className={styles.loader} src={loading04} alt="loading04" />
        </div>
    )
}
export default Loading;