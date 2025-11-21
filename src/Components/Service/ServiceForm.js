import {useState} from "react";
import Input from "../Form/Input";
import SubmitButton from "../Form/SubmitButton";


import styles from "../Project/ProjectForm";
function ServiceForm({handleSubmit, btnText, projectData}){
    const[service, setService] = useState({}

    )

    function submit(e){
        e.preventDefault()
        projectData.services.push(service)
        handleSubmit(projectData)
    }

    function handleChange (e){
        setService({...service, [e.target.name]: e.target.value})

    }

    return(
        <form onSubmit={submit}>
            <Input type="text"
            text= "Nome do serivço"
            name="name"
            placeholder="Insira o nome do serviço"
            handleOnChange={handleChange}/>

             <Input type="number"
            text= "Custo do serivço"
            name="cost"
            placeholder="Insira o valor total"
            handleOnChange={handleChange}/>
 
             <Input type="text"
            text= "Descriçao do serivço"
            name="description"
            placeholder="Descreva o serviço"
            handleOnChange={handleChange}/>
            <SubmitButton text={btnText} />
        </form>
    )
}

export default ServiceForm;