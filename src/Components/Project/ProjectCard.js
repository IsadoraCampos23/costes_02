import styles from "./ProjectCard.module.css"
import { BsPencil, BsFillTrashFill } from "react-icons/bs";
import {Link} from "react-router-dom";

function ProjectCard( {id, name, budget, category, handleRemove}){

    const remove = (e) => {
    e.preventDefault();
    if (handleRemove) handleRemove(id);
}


    return (
        <div className={styles.project_card}>
            <h4>{name}</h4>
            <p><span>Orçamento:</span> R$ {Number(budget).toLocaleString("pt-BR")}</p>
             
            <p className={styles.category_text}>
                <span className={styles[category ? category.toLowerCase() : ""]}></span>
                {category || "Sem categoria"}
            </p>
            <div className={styles.project_card_actions}>
                <Link to={`/project/${id}`}><BsPencil/>Editar</Link>
               
                <button type="button" onClick={remove}>
                    Excluir <BsFillTrashFill/>
                </button>
            </div>
        </div>
    )
}
export default ProjectCard;