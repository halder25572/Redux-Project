import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { Checkbox } from '@/components/ui/checkbox';
import type { ITask } from "@/types";
import { cn } from "@/lib/utils";
import { deleteTask, toggleCompleteState } from "@/redux/features/task/taskSlice";
import { useAppDispatch } from "@/redux/hook";


interface IProps {
    task: ITask;
}


const TaskCard = ({ task }: IProps) => {
    const dispatch = useAppDispatch();
    return (
        <div className="border px-5 py-3 rounded-md">
            <div className="flex justify-between items-center">
                <div className="flex gap-2 items-center">
                    <div className={cn("size-3 rounded-full", {
                        "bg-green-500": task.priority === "low",
                        "bg-yellow-500": task.priority === "medium",
                        "bg-red-500": task.priority === "high",
                    })}></div>
                    <h1>{task.title}</h1>
                </div>
                <div className="flex gap-3 items-center">
                    <Button variant="link" className="fp-0 text-red-500">
                        <Trash2 onClick={() => {
                            console.log("Delete:", task.id);
                            dispatch(deleteTask(task.id))
                        }} />
                    </Button>
                    <Checkbox
                    checked={task.isCompleted}
                    onClick={() => dispatch(toggleCompleteState(task.id))} />
                </div>
            </div>
            <p className="mt-5">{task.description}</p>
        </div>
    );
};

export default TaskCard;