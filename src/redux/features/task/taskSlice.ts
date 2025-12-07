import type { RootState } from "@/redux/store";
import type { ITask } from "@/types";
import { createSlice } from "@reduxjs/toolkit";


interface InitialState {
    tasks: ITask[];
    filter: "all" | "completed" | "pending";
};

const initialState : InitialState = {
    tasks: [
        {
            id: '1364646',
            title: 'Initial Task Frontend',
            description: 'This is the initial task description',
            dueDate: '2025-11-30',
            isCompleted: false,
            priority: 'High',
        },
        {
            id: '1364647',
            title: 'Initial Task GitHub Repo',
            description: 'This is the initial task description',
            dueDate: '2025-11-30',
            isCompleted: false,
            priority: 'Medium',
        },
        {
            id: '1364648',
            title: 'Initial Task Node Backend',
            description: 'This is the is the initial task description',
            dueDate: '2025-12-30',
            isCompleted: false,
            priority: 'Low',
        }
    ],
    filter: "all",
}

const taskSlice = createSlice({
    name: 'task',
    initialState,
    reducers: {},
});


export const selectTasks = (state: RootState) => {
    return state.todo.tasks;
};
export const selectFilter = (state: RootState) => {
    return state.todo.filter;
};

export default taskSlice.reducer;