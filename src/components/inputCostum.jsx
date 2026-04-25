import './inputCostum.css'
function InputCostum({label,value,type,change,placeholder}){
    return(
        <div className="formInput">
            <label htmlFor="">{label}</label>
            <input value={value} type={type} onChange={change} placeholder={placeholder}></input>
        </div>
    )
}

export default InputCostum