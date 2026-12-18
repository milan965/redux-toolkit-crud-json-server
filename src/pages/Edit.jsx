import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { addUser, updateUser } from '../features/users/userSlice'
import axios from 'axios'

const Edit = () => {

  const {stid} = useParams()
 

    const getSingleUser = async() =>{
      try{
        let res = await axios.get(`http://localhost:8000/users/${stid}`)
        

        let {name,age} = res.data

        setFormInput({
            ...forminput,
            name : name,
            age : age
        })
        
      }catch(err){
          console.log(err);
          
      }
    }

    useEffect(()=>{
      getSingleUser()
    },[stid])
  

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
      
      let upUser = {
          id : stid,
          ...forminput
      }

      dispatch(updateUser(upUser))
      navigate('/')
      
      
  }

  return (
    <div align="center">
        <h1>Edit User</h1>
        

       <form onSubmit={handleSubmit}>
          <p>
            Name :- <input type="text" name='name' onChange={handleChange} value={forminput.name} placeholder='Enter name'/>
          </p>

          <p>
            Age :- <input type="text" name='age' onChange={handleChange} value={forminput.age} placeholder='Enter age'/>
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

export default Edit
