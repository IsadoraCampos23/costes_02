import styles from "./Project.module.css"

import { v4 as uuidv4 } from "uuid";
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

import Loading from "../Layout/Loading";
import Container from "../Layout/Container";
import ProjectForm from "../Project/ProjectForm";
import Message from "../Layout/Message";
import ServiceForm from "../Service/ServiceForm";
import ServiceCard from "../Service/ServiceCard";

function Project() {
    const { id } = useParams();
    const [project, setProject] = useState({});
    const [services, setServices] = useState([]);
    const [showProjectForm, setShowProjectForm] = useState
      (false);
      const [showServiceForm, setShowServiceForm] = useState
      (false);
    const [message, setMessage] = useState();
    const [ type, setType] = useState();

    useEffect(() => {
    setTimeout(() => {
        fetch(`http://localhost:3001/projects/${id}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        })
        .then((resp) => resp.json())
        .then((data) => {
            setProject(data);
            setServices(data.services);
        })
        .catch((err) => console.log(err));
    }, 300);
}, [id]);


function editPost(updatedProject) {
     setMessage('');
    if (updatedProject.budget < updatedProject.cost) {
        setMessage("O orçamento não pode ser menor que o custo do projecto!");
        setType ('error');
        return false;
    }
    fetch(`http://localhost:3001/projects/${updatedProject.id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedProject),
    })
    .then(resp => resp.json())
    .then((data) => {
        setProject(data);
        setShowProjectForm(false);
        setMessage("Projecto actualizado com sucesso!")
        setType("success");
    })
    .catch(err => console.log(err));
}

function createService(project) {
    setMessage('')

    // último serviço adicionado
    const lastService = project.services[project.services.length - 1]

    lastService.id = uuidv4()
    const lastServiceCost = lastService.cost
    const newCost = parseFloat(project.cost) + parseFloat(lastServiceCost)

    // validação de orçamento
    if (newCost > parseFloat(project.budget)) {
        setMessage("Orçamento ultrapassado, verifique o valor do serviço")
        setType('error')
        project.services.pop()
        return false
    }

    // soma custo ao custo total do projeto
    project.cost = newCost

    // atualiza projeto no backend
    fetch(`http://localhost:3001/projects/${project.id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(project)
    })
        .then((resp) => resp.json())
        .then((data) => {
            setProject(data)              // <-- atualiza projeto
            setServices(data.services)    // <-- atualiza lista de serviços no estado
            setShowServiceForm(false)
            setMessage("Serviço adicionado com sucesso!")
            setType("success")
        })
        .catch((err) => console.log(err))
}

function removeService(id, cost){
    const servicesUpdated  = project.services.filter(
        (service) => service.id !== id
    )
    const projectUpdated = project

    projectUpdated.services = servicesUpdated
    projectUpdated.cont = parseFloat(projectUpdated.cost) -  parseFloat(cost)

    fetch(`http://localhost:3001/projects/${projectUpdated.id}`,{
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(projectUpdated)
    } ).then((resp) => resp.json())
        .then((data) => {
            setProject(projectUpdated)
            setServices(servicesUpdated)
            setMessage("Serviço removido com sucesso!")
        })
        .catch(err => console.log(err))

}

function toggleProjectForm(){
    setShowProjectForm(!showProjectForm);
}

function toggleServiceForm(){
    setShowServiceForm(!showServiceForm);
}

    return (
         <>
            {project.name ? (
                <div className={styles.project_details}>
                    <Container customClass="colum">
                        {message && <Message type={type} msg={message}/>}
                        <div className={styles.details_container}> 
                            <h1>Projecto: {project.name}</h1>
                            <button onClick={toggleProjectForm} className={styles.btn}>
                                {!showProjectForm ? "Editar projecto" : "Fechar"}
                                </button>
                                {!showProjectForm ? ( 
                                    <div className={styles.project_info}>
                                        <p>
                                            <span>Categoria:</span>{project.category?.name}
                                        </p>
                                        <p><span>Total de Orçamento:</span>R$ { Number(project.budget).toLocaleString("pt-BR")}</p>
                                        <p><span>Total  utilizado:</span>R$ { Number(project.cost).toLocaleString("pt-BR")}</p>
                                    </div>
                                ) : (
                                    <div className={styles.project_info}>
                                        <ProjectForm handleSubmit={editPost} btnText="Concluir ediçao" ProjectData={project} />
                                    </div>
                                )}
                        </div>

                        <div className={styles.service_form_container}>
                            <h2>Adicione um serviço</h2>
                        <button onClick={toggleServiceForm} className={styles.btn}>
                                {!showServiceForm ? "Adicionar serviço" : "Fechar"}
                                </button>
                                <div className={styles.project_info}>
                                    {showServiceForm && (
                                        <ServiceForm handleSubmit={createService} btnText="Adicionar Serviço" projectData={project} />
                                    )}
                                </div>
                        </div>

                        <h2> Serivços</h2>
                        <Container customClass="start">

                             {services.length > 0 &&
                        services.map((service) => (
                            <ServiceCard
                            id={service.id}
                            name={service.name}
                            cost={service.cost}
                            description={service.description}
                            key={service.id}
                            handleRemove={removeService}                       
                            />
                        ))}
                        {services.length === 0 && <p> Nao há serviços cadastrados!</p>}
                            
                        </Container>
                    </Container>
                </div>
            ) : (
                <Loading />
            )}
        </>
    );
}

export default Project;