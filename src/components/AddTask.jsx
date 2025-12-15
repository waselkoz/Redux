import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../redux/todoSlice';

const AddTask = () => {
    const [desc, setDesc] = useState('');
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (desc.trim()) {
            dispatch(addTask(desc));
            setDesc('');
        }
    };

    return (
        <form className="add-task-form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Add a new task..."
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                className="add-input"
            />
            <button type="submit" className="add-btn">Add</button>
        </form>
    );
};

export default AddTask;
