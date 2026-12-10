import NewTask from "./NewTask.jsx";

export default function Tasks({onAddTask, tasks, onDeleteTask, selectedProjectId}) {


    const taskList = tasks.filter(task => task.projectId === selectedProjectId)
    return (
        <section>
            <h2 className="text-2xl font-bold text-stone-700 mb-4"> Tasks</h2>
            <NewTask onAddTask={onAddTask}></NewTask>
            <ul className="mt-8 rounded-md bg-stone-100 p-4">
                {taskList ? taskList.map(task => <li className="flex justify-between my-4" key={task.taskId}><p className="flex-grow capitalize">{task.text}</p><button className="cursor-pointer text-stone-700 hover:text-red-500" onClick={() => onDeleteTask(task.taskId)}>Clear</button></li>) : <p>This project does not have any tasks</p>}
            </ul>
        </section>
    );
}