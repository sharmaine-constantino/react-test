import React, { useEffect, useState } from 'react';
import './App.css';
import { Profile, Card, Input, Timer } from './Profile.tsx'
import User from './Components/UserFetch.tsx';
import { Books } from './Components/Books.tsx';
import { Tasks } from './Components/Tasks.tsx'

type GreetingProps = {
    name: string;
};

;

const friends: string[] = ["Che", "Hanna", "Airam"];
export default function App() {
    return (
        <div>
            <Card title="Sha's Profile" >
            <Profile name="Sha" age={21} />
            
        </Card>
            <ul>{friends.map((f, i) => (<li key={i}>{f}</li>))}</ul>
            <Input />
            <Timer />
            <User />

            <Books />
            <Tasks />
        </div>
       
    );
}