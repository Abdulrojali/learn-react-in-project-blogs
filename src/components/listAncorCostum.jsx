
import {Link} from 'react-router-dom'
import '../pages/pages.css'
function ListAnchorCostum({name,routeUrl}){
    return(
       <Link className='list' to={routeUrl}>{name}</Link>
    )
}

export default ListAnchorCostum