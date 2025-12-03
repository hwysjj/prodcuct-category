import React, { useState } from 'react';

const INITIAL_TASKS = [
    { name: 'Task 1', status: 'pending' },
    { name: 'Task 2', status: 'pending' },
    { name: 'Task 3', status: 'pending' }
];

function TaskDetai({ task }) {
    return (
        <>
            <span>{task.name} - {task.status}</span>
        </>
    );
}

function App1() {
    const [taskList, setTaskList] = useState(INITIAL_TASKS);
    const [running, setRunning] = useState(false);

    const doneCount = taskList.filter(task => task.status === 'done').length;
    const runningTask = taskList.find(task => task.status === 'running')?.name || 'None';

    const addTask = () => {
        setTaskList([...taskList, { name: `Task ${taskList.length + 1}`, status: 'pending' }]);
    }

    const runTask = async () => {
        if (running) return;
        setRunning(true);
        for (const [i, task] of taskList.entries()) {
            if (task.status === 'done') continue;
            setTaskList(prev => prev.map((t, idx) => idx === i ? { ...t, status: 'running' } : t));
            await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate task running for 1 second
            setTaskList(prev => prev.map((t, idx) => idx === i ? { ...t, status: 'done' } : t));
        }
        setRunning(false);
    }

    return (
        <>
            <button onClick={addTask} disabled={running}>Add Task</button>
            <button onClick={runTask} disabled={running || taskList.length === 0}>Run Task</button>
            <p>{runningTask} is running, {doneCount} tasks done, {taskList.length} in Total</p>
            <p>
                Task List:
            </p>
            {taskList.map((task) => (
                <div key={task.name}>
                    <TaskDetai task={task} />
                </div>
            ))}
        </>
    );
}

export default App1;