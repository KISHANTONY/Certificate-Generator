import React, { useState } from 'react'
import Preview from '../Components/Preview'
import Form from '../Components/Form'

function CertGenerator() {
  const [formdata,setFormData]=useState({
    name:"",
    type:"",
    message:"",
    leftname:"",
    rightname:""
  })
  const [finish,setFinish]=useState(false)
  return (
    <>
    <div className="flex justify-center items-center min-h-screen overflow-x-hidden ">
      {finish ? (
        <div className="flex justify-center w-full">
          <div className="w-full max-w-3xl flex justify-center">
            <Preview formdata={formdata} setFormData={setFormData} finish={finish} />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 justify-between w-full px-6 gap-8">
          <div className="w-full">
            <Form formdata={formdata} setFormData={setFormData} setFinish={setFinish} />
          </div>
          <div className="w-full flex justify-center ">
            <Preview formdata={formdata} setFormData={setFormData} />
          </div>
        </div>
      )}
    </div>
  </>
  
  )
}

export default CertGenerator
