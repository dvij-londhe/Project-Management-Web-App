import { useState } from 'react'
import ProjectsSidebar from "./components/ProjectsSidebar.jsx"
import './App.css'
import NewProject from './components/NewProject.jsx'
import DefaultPage from './components/DefaultPage.jsx'

function App() {

  const [projectsState, setProjectsState] = useState({
    selectedProjectID: undefined,
    projects:[]
  })

  function handleAddProject() {
    console.log(projectsState);
    setProjectsState(currentState => {
      return {
        ...currentState,
        selectedProjectID: null
      }
    })
  }

  let content;

  if(projectsState.selectedProjectID === null) {
    content = <NewProject/>;
  } else {
    content = <DefaultPage onAddProject={handleAddProject}></DefaultPage>;
  }

  return (
    <main className="h-screen my-8 flex gap-8">
      <ProjectsSidebar onAddProject={handleAddProject}/>
      {content}
    </main>
  )
}

export default App
