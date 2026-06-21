import React from 'react'
import { useState } from 'react';
import { EachBots } from './EachBots';
export const CreateJob = (props) => {

    let [jobCounter, setJobCounter] = useState(0)

  const [newBot, setNewBot]=useState({id:'', botname:'', status:''})
  const [bots, setBotValues]=useState([
    {id: 1, botname: "Extracting emails", status: "Running"},
    {id: 2, botname: "Sending email notification", status: "Completed"},
    {id: 3, botname: "Read emails", status: "Stopped"}
  ])
  
  const handleClickEvent=()=> {
    setJobCounter(jobCounter + 1)
    console.log("Run job", jobCounter)
  }

  function handleDelete (id) {
    console.log(id)
    setBotValues(bots.filter(bot=> id !== bot.id))
  }

  const addBotToList =()=> {
    if(newBot.id.trim()!== '' && newBot.botname.trim()!== '' && newBot.status.trim()!== '') {
      setBotValues([...bots, newBot])
      setNewBot({id:'', botname:'', status:''})
    }
  }

  const [show, setShow]=useState(true)

    return (
        <div>
        <h1>Bots running in {props.runJob} for the year {props.fiscalYear}: {jobCounter}</h1>
        <button onClick={handleClickEvent} value="Run job">Create a job</button> <br></br>
       
        <ul>
          <button onClick={()=>setShow(!show)}>Click here</button>

          {show && bots.map((bot)=> (<EachBots bot={bot} key={bot.id} handleDelete={handleDelete} />) )}
      
        </ul>
        <br></br>

        <input type="text" value={newBot.id} onChange={(e)=> setNewBot({...newBot, id: e.target.value})} placeholder="Enter ID"/>   
        <input type="text" value={newBot.botname} onChange={(e)=> setNewBot({...newBot, botname: e.target.value})} placeholder="Enter Bot Name"/>
        <input type="text" value={newBot.status} onChange={(e)=> setNewBot({...newBot, status: e.target.value})} placeholder="Enter Bot Status"/>
        

        <button onClick={addBotToList}>Add Bots</button>
      </div>
    )
}
