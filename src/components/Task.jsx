import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, editTask, deleteTask } from '../redux/todoSlice';

const Task = ({ task }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [newDesc, setNewDesc] = useState(task.description);
    const dispatch = useDispatch();

    const handleEdit = () => {
        if (isEditing && newDesc.trim()) {
            dispatch(editTask({ id: task.id, newDescription: newDesc }));
        }
        setIsEditing(!isEditing);
    };

    const handleDelete = () => {
        dispatch(deleteTask(task.id));
    };

    const handleToggle = () => {
        dispatch(toggleTask(task.id));
    };

    return (
        <div className={`task-card ${task.isDone ? 'done' : ''}`}>
            <div className="task-content">
                {isEditing ? (
                    <input
                        type="text"
                        value={newDesc}
                        onChange={(e) => setNewDesc(e.target.value)}
                        className="edit-input"
                        autoFocus
                    />
                ) : (
                    <span className="task-desc" onClick={handleToggle}>{task.description}</span>
                )}
            </div>

            <div className="task-actions">
                <button onClick={handleToggle} className="btn-toggle">
                    {task.isDone ? 'Undo' : 'Complete'}
                </button>
                <button onClick={handleEdit} className="btn-edit">
                    {isEditing ? 'Save' : 'Edit'}
                </button>
                <button onClick={handleDelete} className="btn-delete">Delete</button>
            </div>
        </div>
    );
};

export default Task;
