import { useState } from 'react'
import ProjectsSidebar from "./components/ProjectsSidebar.jsx"
import './App.css'
import NewProject from './components/NewProject.jsx'
import DefaultPage from './components/DefaultPage.jsx'

function App() {
  return (
    <main className="h-screen my-8 flex gap-8">
      <ProjectsSidebar/>
      <DefaultPage></DefaultPage>
    </main>
  )
}

export default App
