import { useState, useRef } from 'react'
import ProjectsSidebar from "./components/ProjectsSidebar.jsx"
import './App.css'
import NewProject from './components/NewProject.jsx'
import DefaultPage from './components/DefaultPage.jsx'

function App() {

  const [projectsState, setProjectsState] = useState({
    selectedProjectID: undefined,
    projects:[]
  })

  console.log(projectsState.projects)

  function handleAddNewProject() {
    setProjectsState(currentState => {
      return {
        ...currentState,
        selectedProjectID: null
      }
    })
  }

  function handelSaveProject(projectData) {
    
    setProjectsState(currentState => {
      
      const newProjects = [...currentState.projects];
      
      newProjects.push({
        id : projectData.id,
        title : projectData.title,
        description: projectData.description,
        dueDate: projectData.dueDate
      })

      return {
        ...currentState,
        projects: [...newProjects]
      }
    })
    
  }

  function handleCalcel() {
    setProjectsState(currentState => {
      return {
        ...currentState,
        selectedProjectID: undefined
      }
    })
  }


  let content;

  if(projectsState.selectedProjectID === null) {
    content = <NewProject onCancel={handleCalcel} onSaveProject={handelSaveProject} />;
  } else if(projectsState.selectedProjectID === undefined){
    content = <DefaultPage onAddNewProject={handleAddNewProject}></DefaultPage>;
  }

  return (
    <main className="h-screen my-8 flex gap-8">
      <ProjectsSidebar 
        onAddNewProject={handleAddNewProject}
        projects={projectsState.projects}
      />
      {content}
    </main>
  )
}

export default App;