import './buttonCostum.css'
function ButtonCostum({name,actions}){
    if(!name || !actions){
        return <b>this button not to be use</b>
    }
    else{
        return (<button onClick={actions}>{name}</button>)
    }
}

export default ButtonCostum