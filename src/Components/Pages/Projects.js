import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

import Message from "../Layout/Message";
import Container from "../Layout/Container";
import Loading from "../Layout/Loading";
import LinkButton from "../Layout/LinkButton";
import ProjectCard from "../Project/ProjectCard";

import styles from "./projects.module.css";

function Projects(){
    const [projects, setProjects] = useState([]);
    const [removeLoading, setRemoveLoading] = useState(false);
    const [projectMessage, setProjectMessage] = useState("");

    const location = useLocation();
    let message = "";
    if(location.state){
        message = location.state.message;
    }

    useEffect(() => {
        setTimeout(() =>{
        fetch("http://localhost:3001/projects", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
          })

          .then((resp) => resp.json())
          .then((data) => {
            setProjects(data);
            console.log(data);
            setRemoveLoading(true);
          })
            .catch((err) => console.log(err))
              }, 300)
    }, [])

    function removeProject(id){
        fetch(`http://localhost:3001/projects/${id}`, {
            method: "DELETE",
            headers: {
                "Content-type": "application/json", 
            },

        }).then((resp) => resp.json())
        .then((data) => {
            setProjects(projects.filter((project) => project.id !== id))
            setProjectMessage("Projecto removido com sucesso!");
        })
        .catch(err => console.log(err));
    }

    return(
    <div className={styles.project_container}>
        <div className={styles.tittle_container}>
            <h1>Meus Projectos</h1>
            <LinkButton to="/newproject" text= "Criar Projecto"/>
        </div>
        {message &&< Message type="success" msg= {message}/>}
        {projectMessage &&< Message type="success" msg= {projectMessage}/>}
        <Container customClass= "start">
            {projects.length > 0 && 
            projects.map((project) =>
            <ProjectCard 
            key={project.id} 
            name={project.name}
            id={project.id}
            budget={project.budget}
            category={project.category?.name} handleRemove={removeProject}
            />)
            }
            {!removeLoading && <Loading/>}
            {removeLoading && projects.length === 0 && (
                <p>Nao há projectos cadastrados!</p>
            )}

        </Container>
    </div>
)
}


export default Projects;