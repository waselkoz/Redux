import { createSlice } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

const initialState = {
    tasks: [
        { id: uuidv4(), description: 'be fullstack dev', isDone: false },
    ],
    filter: 'all', // can be 'all', 'done', 'not_done'
};

const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        addTask: (state, action) => {
            // action.payload is the new task description
            state.tasks.push({
                id: uuidv4(),
                description: action.payload,
                isDone: false,
            });
        },
        deleteTask: (state, action) => {
            // action.payload is the id
            state.tasks = state.tasks.filter((task) => task.id !== action.payload);
        },
        editTask: (state, action) => {
            // action.payload is { id, newDescription }
            const { id, newDescription } = action.payload;
            const task = state.tasks.find((task) => task.id === id);
            if (task) {
                task.description = newDescription;
            }
        },
        toggleTask: (state, action) => {
            // action.payload is the id
            const task = state.tasks.find((task) => task.id === action.payload);
            if (task) {
                task.isDone = !task.isDone;
            }
        },
        setFilter: (state, action) => {
            // action.payload is 'all', 'done', or 'not_done'
            state.filter = action.payload;
        },
    },
});

export const { addTask, deleteTask, editTask, toggleTask, setFilter } = todoSlice.actions;
export default todoSlice.reducer;
