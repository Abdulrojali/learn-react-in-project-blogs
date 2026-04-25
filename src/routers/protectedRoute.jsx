// membuat protect route untuk login
// navigate di gunakan untuk menavigasi alur router
import { Navigate } from "react-router-dom"

// param children di gunakan untuk return nilai awal yaitu route ke dashboard
const ProtectedRoute=({children})=>{

    // localstorage mengambil data idLogin di storage sementara
    const getIdAuth = localStorage.getItem("idLogin")
    if(!getIdAuth){
        return <Navigate to="/"/>
    }
    else{
        return children
    }
}

export default ProtectedRoute