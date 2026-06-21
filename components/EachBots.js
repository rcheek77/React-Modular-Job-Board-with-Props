import React from 'react'

export const EachBots = (props) => {
    return (
        <div>
            <li className={props.bot.status==="Completed" ? "Completed" : "Running"}>
            <span>{props.bot.id} - {props.bot.botname}  - {props.bot.status} 
              <button onClick = {()=> props.handleDelete(props.bot.id)}>Delete Job</button>
            </span></li>
        </div>

// alternative:
 // export const EachBots = ({bot, handleDelete}) => {
        
//            return (
 //       <div>
   //         <li className={bot.status==="Completed" ? "Completed" : "Running"}>
 //           <span>{bot.id} - {bot.botname}  - {bot.status} 
 //             <button onClick = {()=> handleDelete(bot.id)}>Delete Job</button>
 //           </span></li>
 //       </div>
    )
}