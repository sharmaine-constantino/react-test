import React from "react";
import { useState, useEffect } from "react";

type ProfileProps = { name: string; age: number };
export function Profile({ name, age }: ProfileProps) {
    const [show, setShow] = useState(false);
    return (
        <div>
            <h2>{name}</h2>
            {show && <p>Age: {age}</p>}
            <button onClick={() => setShow(!show)}>
                {show ? "Hide Age" : "Show Age"}
            </button>
        </div>
        
    );
}

type CardProps = { title: string; children: React.ReactNode };
export function Card({ title, children }: CardProps) {
return (
    <div>
        <h2>{title}</h2>
        <div>{children}</div>
    </div>
        );
}

export function Input() {
    const [name, setName] = useState("");

    return (
        <div>
            <input value={name} onChange={(e) => setName(e.target.value)}
            />
            <p>Hello, {name || "there"}</p>
        </div>
    );
}

export function Timer() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCount((c) => c + 1);
        }, 1000);
        return () => clearInterval(interval);
}, []);
    return <h1>Timer: {count}</h1>;
}

//useEffects - hooks, after effects
//useState - hooks, store current state
