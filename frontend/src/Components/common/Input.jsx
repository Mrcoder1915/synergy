const Input = ({type, placeholder, className, onchange, value}) => {
  return (
     <input 
        value={value}
        type = {type}
        placeholder = {placeholder}
        onChange={onchange}
        className={`w-full h-10 p-2  border-2 border-white outline-none text-white rounded-[10px] ${className}`}/>
  )
}

export default Input
