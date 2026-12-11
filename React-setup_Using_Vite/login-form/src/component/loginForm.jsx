import { useState } from "react"
import "../App.css"

export function LoginForm() {
       let [isInputShow , setInputFiled] = useState(false)
       
       function ShowHidePassWord(){
        if(isInputShow){
            setInputFiled(false)
        }else{
            setInputFiled(true)
        }
       }

      return (
        <>
          <div>
            <input type="text" placeholder="Email" className="inputBox" />
          </div>

          <div>
            <input type={isInputShow ? "password":"text"} placeholder="Password" className="inputBox"/>
            <button onClick={ShowHidePassWord}>{isInputShow ? "Show":"Hide"}</button>
          </div>
          <button className="LoginBtn">Login</button>
          <button className="LoginBtn">Sign Up</button>
        </>
    )

}