import Logo from "../images/logo.jpg"

import React from "react"

export const Header = ()=> {
    return (
        <header>
            <img src={Logo} alt = '' style={{width: 150}}></img>
            <br></br>
        </header>
    )
}