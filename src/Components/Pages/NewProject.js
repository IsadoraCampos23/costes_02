import {useNavigate} from "react-router-dom";

import styles from "./NewProject.module.css";
import ProjectForm from "../Project/ProjectForm";

function NewProject(){
    const navigate = useNavigate();

    function createPost(project){
        //initialize cost and services
        project.cost = 0;
        project.services =[];

        fetch("http://localhost:3001/projects",{
            method: "POST",
            headers:{
                'Content-type': 'application/json', 
            },
            body: JSON.stringify(project),

        })
        .then((resp) => resp.json())
        .then((data) => {
            console.log("Projeto criado:", data)
            //redirect
            navigate("/Projects", {state: {message : "Projecto criado com sucesso"}})
            
        })
        .catch((err) => console.log(err))
    }   

    return(
        <div  className= {styles.newproject_container}>
            <h1>Criar Projectos</h1>
             <p>Crie seu projecto para depois adicionar os serviços.</p>
             <ProjectForm handleSubmit ={createPost}  btnText="Criar projecto"/>
        </div>
    )
}
export default NewProject;