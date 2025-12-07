import { selectTasks } from "@/redux/features/task/taskSlice";
import { useAppSelector } from "@/redux/hook";
// import TaskCard from "@/tasks/TaskCard";
import { AddTaskModal } from "./AddTaskModal";
import TaskCard from "@/tasks/TaskCard";





const Tasks = () => {
    const tasks = useAppSelector(selectTasks);
    

    return (
        <div className="mx-auto max-w-7xl px-5 mt-20">
            <div className="flex justify-between items-center">
                <h1>Tasks</h1>
                <AddTaskModal/>
            </div>
            <div className="space-y-5 mt-5">
                {
                    tasks.map((task) => (
                        <TaskCard task={task} key={task.id}/>
                    ))
                }
            </div>
        </div>
    );
};

export default Tasks;