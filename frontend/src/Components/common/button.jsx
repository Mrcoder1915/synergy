import React from 'react'

const button = ({text, Icon, ClassName, buttonOnclick, disable}) => {
  return (
    <button disabled={disable} onClick={buttonOnclick} className={` p-1.5 border-2 border-black bg-[#67C090] rounded-[5px] inline-flex gap-2 items-center text-[20px] justify-center  ${ClassName}`}>
        {text} {Icon && Icon}
    </button>
  )
}

export default button
