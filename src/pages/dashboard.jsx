import { useState } from 'react'
import {useNavigate,Outlet} from 'react-router-dom'
import ListAnchorCostum from '../components/listAncorCostum'
import './pages.css'

function ExitAnchor({name,actions}){
    return <a className="anchors" onClick={actions}>{name}</a>
}


function DashboardPage(){
    const [link,setlinks]=useState(['home','profile','blogs','settings'])
    const navigate=useNavigate()
    const exit=()=>{
        localStorage.removeItem("idLogin")
    navigate('/')
}

    return(
        <div className='container-dashboard'>
    <nav>
             <h1>this dashboard</h1>
        {/* // link digunakan untuk navigasi outlet */}
        <div className="links-container">
        {
            link.map((data,index)=>{
              return  <ListAnchorCostum key={index} routeUrl={data} name={data}/>
            })
        }
        </div>
        <ExitAnchor name="exit" actions={exit}/>
    </nav>
    {/* // outlet menampilkan halaman child */}
    <Outlet/>
        </div>
    )
}
export default DashboardPage