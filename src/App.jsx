import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

import { fetchUsers } from "./features/users/userSlice"; 

import UserForm from "./components/UserForm";
import UserList from "./components/UserList";



function App() {
  const dispatch = useDispatch();

  const [editUser, setEditUser] = useState(null);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">
        Redux Toolkit CRUD Application
      </h1>

      <UserForm
        editUser={editUser}
        setEditUser={setEditUser}
      />

      <UserList setEditUser={setEditUser} />
    </div>
  );
}

export default App;