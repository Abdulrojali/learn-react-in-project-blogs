import { Link,useNavigate } from "react-router-dom";
import InputCostum from "../components/inputCostum";
import ButtonCostum from "../components/buttonCostum";
import { useState } from "react";
import './pages.css'
function RegistersPage(){
      const navigate = useNavigate()
      const [name,setname] =useState("")
      const [username,setUsername] =useState("")
      const [password,setPassword] =useState("")

      const validationRegisters =()=>{
        if(!name || !username || !password){
          alert('please input registers input')
            window.location.reload()
        }
        else{
          alert("sukses registers")
          navigate('/')
        }
      }
    return (
      <div className="container">
        <div className="form-registers">
          <h1 className="form-heading">form registers</h1>
          <InputCostum label="name" value={name} change={(nameTarget)=>setname(nameTarget.target.value)} placeholder="masukkan nama anda" type="text" />
          <InputCostum label="username" value={username}change={(nameTarget)=>setUsername(nameTarget.target.value)} placeholder="masukkan username anda" type="text" />
          <InputCostum label="password" value={password} change={(nameTarget)=>setPassword(nameTarget.target.value)} placeholder="masukkan password anda" type="text" />
          <ButtonCostum name="registers" actions={validationRegisters}/>
        <b className="form-detailAnchor">sudah punya accounts ? <Link className="anchor" to="/">login</Link> sekarang juga!!</b>
        </div>
        
      </div>
    )
}

export default RegistersPage