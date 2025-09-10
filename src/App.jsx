import React from 'react'
import { useState } from 'react'

const App = () => {
  const [username, setusername] = useState('')
  
  const SubmitHandler = (e) => {
    e.preventDefault();
    console.log(username)
    setusername('')
  }
  
  return (
    <div>
      <form onSubmit={(e) => {
        SubmitHandler(e)
      }}>
        <input  className='px-4 py-3 text-xl m-5 rounded' 
        type="text" 
        placeholder='Please Enter Your Name' 
        value={username}
        onChange={(e)=>setusername(e.target.value)}
        
        />
        <button className='px-4 py-3 text-xl font-semibold bg-emerald-600 rounded text-white'>Submit</button>

      </form>


    </div>
  )
}

export default App