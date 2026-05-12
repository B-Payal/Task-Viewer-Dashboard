import { useEffect, useState } from "react";
import API from "../api";
import React from "react";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  useEffect(()=>{

    async function fetch(){
      try{
    const data = await API.get("/todos")
    setTasks(data.data);}catch(err){
      throw new Error(err);
    }
    }
    fetch();
  } , [])

  // TODO:
  // Use useEffect to fetch tasks
  // Use API.get("/todos")
  // Store response in state
  // Handle errors using try/catch

  return (
    <div>
      <h2>Tasks List</h2>
      <ul>
      { Array.isArray(tasks) && tasks.slice(0 , 5).map((t)=><li key={t.id}>{t.title}</li>)}
      </ul>

      {/* TODO: Display first 5 tasks (title only) */}
      {/* Hint: use tasks.slice(0, 5).map(...) */}
      {/* Hint: use task.id as key */}

    </div>
  );
}

export default Tasks;
