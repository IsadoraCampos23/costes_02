import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Home from "./Components/Pages/Home";
import Project from "./Components/Pages/Project";
import Company from "./Components/Pages/Company";
import Contact from "./Components/Pages/Contact";
import NewProject from "./Components/Pages/NewProject";
import Projects  from "./Components/Pages/Projects";


import Container from "./Components/Layout/Container";
import NavBar from "./Components/Layout/NavBar";
import Footer from "./Components/Layout/Footer";

  
function App() {
  return (
      <Router>
       <NavBar/>
        <Container customClass= "min-height">
          <Routes>
            <Route exact path="/" element={<Home/>}/>
            <Route path="/company" element={<Company/>}/>
            <Route path="/contact" element={<Contact/>}/>
            <Route path="/projects" element={<Projects/>}/>
            <Route path="/newproject" element={<NewProject/>}/>
            <Route path="/project/:id" element={<Project/>}/>
          </Routes>
        </Container>
        <Footer/>
      </Router>
   
  );
}

export default App;   
