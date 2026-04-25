import { useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import InputCostum from "../components/inputCostum";
import ButtonCostum from "../components/buttonCostum";
import './pages.css'
function LoginPage (){
    const navigate = useNavigate()
    const [usernameValue,setUsername]=useState("")
    const [passwordValue,setPassword] =useState("")
    const getInputUsername=(user)=>{
        setUsername(user.target.value)
    }
      const getInputPassword=(pass)=>{
        setPassword(pass.target.value)
    }
    const validationlogin=()=>{
        if(usernameValue==="" || passwordValue===""){
            alert('please input your username or password')
            window.location.reload()
        }
        else{
            if(usernameValue==="rudi1" && passwordValue==="rudi123"){
                alert("sukses login!, welcome rudi")
                const data={name:"rudi",id:"2390479qhjw9heq"}
                localStorage.setItem("idLogin",{context:data})
                navigate('/dashboard')
            }
            else{
                alert("invalid input, please try again")
                window.location.reload()
            }
        }
    }
    return(
        <div className="container">
        <div className="form-login">
            <h1 className="form-heading">login menu</h1>
            <InputCostum label="username" value={usernameValue} type="text" change={getInputUsername} placeholder="masukkan username anda"/>
            <InputCostum label="password" value={passwordValue} type="text" change={getInputPassword} placeholder="masukkan password anda"/>
            <ButtonCostum name="login" actions={validationlogin}/>
            <b className="form-detailAnchor">belum punya accounts ? <Link className="anchor" to="/registers">registers</Link> sekarang juga!!</b>
        </div>
        </div>

    )
}

export default LoginPage