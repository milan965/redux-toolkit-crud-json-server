
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { allUsers, deleteUser } from '../features/users/userSlice'

const View = () => {

    const navigate = useNavigate()
    const dispatch = useDispatch()

    const { users, loading, error } = useSelector(state => state.crud)

    useEffect(() => {
        dispatch(allUsers())
    }, [dispatch])

   

    return (
        <div align="center">

            <h1>View User</h1>

            {loading && <p>Loading...</p>}

            {error && <p>{error}</p>}

            <table border="1" width="500">
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.age}</td>
                            <td>
                                <button onClick={ () => dispatch(deleteUser(user.id)) }>Delete</button>
                                <button onClick={ () => navigate(`/edit/${user.id}`) }>Edit</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <hr />

            <Link to="/add">Add</Link>

        </div>
    )
}

export default View
