import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { addUser } from '../features/users/userSlice'

const Add = () => {

  const navigate = useNavigate()
  const dispatch = useDispatch()

  let [forminput,setFormInput] = useState({
      name : '',
      age : ''
  })

  const handleChange = (e) => {
    const {name,value} = e.target
      setFormInput({
          ...forminput,
          [name] : value
      })
  }

  const handleSubmit = async(e) => {
      e.preventDefault()
      
      dispatch(addUser(forminput))
      alert("User add")
      navigate('/')
      
  }

  return (
    <div align="center">
        <h1>Add User</h1>
        

       <form onSubmit={handleSubmit}>
          <p>
            Name :- <input type="text" name='name' onChange={handleChange} placeholder='Enter name'/>
          </p>

          <p>
            Age :- <input type="text" name='age' onChange={handleChange} placeholder='Enter age'/>
          </p>

          <p>
            <input type="submit"/>
        </p>
       </form>


        <hr />
        <Link to={`/`}>View</Link>

    </div>
  )
}

export default Add
