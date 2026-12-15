import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addUser, updateUser } from "../features/users/userSlice";

function UserForm({ editUser, setEditUser }) {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    if (editUser) {
      setFormData({
        name: editUser.name,
        email: editUser.email,
        password: editUser.password,
      });
    }
  }, [editUser]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editUser) {
      dispatch(updateUser({
        id: editUser.id,
        ...formData,
      }));

      setEditUser(null);
    } else {
      dispatch(addUser(formData));
    }

    setFormData({
      name: "",
      email: "",
      password: "",
    });
  };

  return (
    <div className="card p-4 mb-4">
      <h3>{editUser ? "Update User" : "Add User"}</h3>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          className="form-control mb-3"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          className="form-control mb-3"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          className="form-control mb-3"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button className="btn btn-primary" type="submit">
          {editUser ? "Update User" : "Add User"}
        </button>

        {editUser && (
          <button
            type="button"
            className="btn btn-secondary ms-2"
            onClick={() => {
              setEditUser(null);
              setFormData({
                name: "",
                email: "",
                password: "",
              });
            }}
          >
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}

export default UserForm;