import './App.css';
import Header from "./components/Header";
import TaskCard from './components/TaskCard';
import ProjectCard from "./components/ProjectCard";

function App(){
  return (
    <div className='app'>
      <Header/>
      <main className='main'>
        <h1>My dev panel</h1>
        <section className='projects'>
          <h2>My project</h2>
          <ProjectCard />
          <ProjectCard />
        </section>
        <section className="tasks">
          <h2>My task</h2>
          <TaskCard />
        </section>
      </main>
    </div>
  )
}
export default App;