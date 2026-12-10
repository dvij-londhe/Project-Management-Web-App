import { useState, useRef } from 'react'
import ProjectsSidebar from "./components/ProjectsSidebar.jsx"
import './App.css'
import NewProject from './components/NewProject.jsx'
import DefaultPage from './components/DefaultPage.jsx'
import SelectedProject from './components/SelectedProject.jsx'

function App() {

  const [projectsState, setProjectsState] = useState({
    selectedProjectID: undefined,
    projects:[],
    tasks: [],
  })

  console.log(projectsState.tasks);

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
        selectedProjectID: undefined,
        projects: [...newProjects]
      }
    })
    
  }

  function handleCancel() {
    setProjectsState(currentState => {
      return {
        ...currentState,
        selectedProjectID: undefined
      }
    })
  }

  function handleViewProject(projectId) {
    setProjectsState(currentState => {
      return {
        ...currentState,
        selectedProjectID: projectId
      }
    })
  }

  function handleDeleteProject(projectId) {
    setProjectsState(currentState => {
      return {
        selectedProjectID: undefined,
        projects: currentState.projects.filter(
          project => project.id !== projectId
        )
      };
    });
  }

  function handleAddTask(text) {
    setProjectsState(currentState => {

      const newTask = {
        projectId: currentState.selectedProjectID,
        taskId: Math.random(),
        text: text
      }

      return {
        ...currentState,
        tasks: [...currentState.tasks, newTask]
      }
    })
  }

  function handleDeleteTask(taskId) {
    setProjectsState(currentState => {
      return {
        ...currentState,
        tasks: currentState.tasks.filter(task => taskId !== task.taskId)
      }
    })
  }


  let content = <SelectedProject
                   onDelete={handleDeleteProject} 
                   projects={projectsState.projects} 
                   projectId={projectsState.selectedProjectID}
                   onAddTask={handleAddTask}
                   onDeleteTask={handleDeleteTask}
                   tasks={projectsState.tasks}
                   />;

  if(projectsState.selectedProjectID === null) {
    content = <NewProject onCancel={handleCancel} onSaveProject={handelSaveProject} />;
  } else if(projectsState.selectedProjectID === undefined){
    content = <DefaultPage onAddNewProject={handleAddNewProject}></DefaultPage>;
  }

  return (
    <main className="h-screen my-8 flex gap-8">
      <ProjectsSidebar 
        onAddNewProject={handleAddNewProject}
        projects={projectsState.projects}
        onViewProject={handleViewProject}
        selectedProjectId={projectsState.selectedProjectID}
      />
      {content}
    </main>
  )
}

export default App;