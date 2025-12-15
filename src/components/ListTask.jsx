import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setFilter } from '../redux/todoSlice';
import Task from './Task';

const ListTask = () => {
    const { tasks, filter } = useSelector((state) => state.todo);
    const dispatch = useDispatch();

    const filteredTasks = tasks.filter((task) => {
        if (filter === 'done') return task.isDone;
        if (filter === 'not_done') return !task.isDone;
        return true; // 'all'
    });

    return (
        <div className="list-task-container">
            <div className="filter-buttons">
                <button
                    className={filter === 'all' ? 'active' : ''}
                    onClick={() => dispatch(setFilter('all'))}
                >
                    All
                </button>
                <button
                    className={filter === 'done' ? 'active' : ''}
                    onClick={() => dispatch(setFilter('done'))}
                >
                    Done
                </button>
                <button
                    className={filter === 'not_done' ? 'active' : ''}
                    onClick={() => dispatch(setFilter('not_done'))}
                >
                    Not Done
                </button>
            </div>

            <div className="tasks-list">
                {filteredTasks.length > 0 ? (
                    filteredTasks.map((task) => <Task key={task.id} task={task} />)
                ) : (
                    <p className="no-tasks">No tasks found!</p>
                )}
            </div>
        </div>
    );
};

export default ListTask;
