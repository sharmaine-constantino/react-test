
import { useEffect, useState } from 'react';
//import type { Task } from '../types/tasks';
export interface Task {
    id: number;
    title: string;
    isCompleted: boolean;
}
export function Tasks() {
    const [task, setTask] = useState<Task[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>('');
    const [newtitle, setNewTitle] = useState<string>('');
    const api_url = 'https://localhost:7202/api/Task';
    useEffect(() => {
        fetch(`${api_url}`)
            .then(res => {
                if (!res.ok) { throw new Error(`error: ${res.status}`); }
                return res.json();

            })
            .then(data => {
                setTask(data);
                setLoading(false);
            })
            .catch(err => {
                console.error('error', err);
                setLoading(false);
                setError("error");
            })
    }, []);

    const deleteTask = (id: number) => {
        fetch(`${api_url}/${id}`, {
            method: 'DELETE'
        })
            .then(res => {
                if (!res.ok) {
                    throw new Error(`error: ${res.status}`);
                }
                setTask(prev => prev.filter(t => t.id !== id));
            })
            .catch(err => {
                console.error('error', err);
                setError(`err, ${err.message}`);
            });
    }
    const updateTask = (id: number, updated: Partial<Task>) => {
        fetch(`${api_url}/${id}`,
            {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(updated)
            })
            .then(res => {
                if (!res.ok) {
                    setLoading(false);
                    throw new Error(`error: ${res.status}`)
                }
                return res.json();
            })
            .then((updatedTask: Task) => {
                setTask(prev => prev.map(t => (t.id === id ? updatedTask : t)));
                setLoading(false);
            })
            .catch(err => {
                console.error("error", err);
                setError(`error ${err.message}`);
                setLoading(false);
            })
    }

    const addTask = (e: React.FormEvent) => {
        e.preventDefault();
        const newTask = { id: 0, newtitle, isCompleted: false };
        fetch(`${api_url}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({title : newtitle})
        })
            .then(res => {
                if (!res.ok) {
                    throw new Error(`error: ${res.status}`);
                }
                return res.json();
            })
            .then((newTask: Task) => {
                setTask(prev => [...prev, newTask]);
                setNewTitle('');
            })
            .catch(err => {
                console.error('error', err);
                setError(`error, ${err.message}`);
            });
    }

    if(loading) {
        return <div>Loading...</div>;
    }
    if(error) {
        return <div>{error}</div>;
    }
    return (
        <div>
            <h1>Task</h1>
            <div>
                <input type="text" value={newtitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="enter new task..." /> <button onClick={addTask }>Add</button>
            </div>
            {task.length === 0 ? (<p>no tasks yet...</p>) : (
            <ul>{task.map(t => (
                <li key={t.id}>{t.title}{" "}
                <button onClick={() => deleteTask(t.id)}>Delete</button>
                    <button onClick={() => updateTask(t.id, { ...t, isCompleted: !t.isCompleted })}>{ t.isCompleted === true ? "completed" : "not yet"} </button>
                </li>))}
            </ul>)}
        </div>
    );
}