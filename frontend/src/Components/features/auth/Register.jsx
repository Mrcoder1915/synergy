import React from "react"
import Button from "../../common/button"
import Input from "../../common/Input"

const Register = ({onclick, show}) => {
  return (
    <div className={`w-full md:w-[400px]  md:bg-[rgba(255,255,255,.15)] transition-all ease-in duration-300 backdrop-blur-2xl rounded-2xl p-3 md:p-1.5 select-none flex flex-col absolute  ${show == "register"?  "visible translate-x-[0]": "invisible translate-x-[200%] "} `}>
        <h1 className='text-center text-4xl mt-10 text-[#67C090]'>Sign Up</h1>
        <div className='pt-10 w-full flex flex-col gap-5 mb-10'>
            <Input type="text" placeholder="User name"/>
            <Input type="email" placeholder="Email"/>
            <Input type="password" placeholder="password"/>
        </div>
        <div>
          <Button text="Sign Up" ClassName="w-full"/>
        </div>
         <div className="w-full text-white py-2">
            <p>Already have an account: <b className="underline" onClick={onclick}>SIGN IN</b></p>
        </div>
    </div>
  )
}

export default React.memo(Register)
