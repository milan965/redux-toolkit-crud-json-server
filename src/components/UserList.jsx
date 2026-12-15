import { useSelector, useDispatch } from "react-redux";
import { deleteUser } from "../features/users/userSlice";

function UserList({ setEditUser }) {
  const dispatch = useDispatch();

  const { users, loading, error } = useSelector(
    (state) => state.users
  );

  if (loading) return <h4>Loading...</h4>;

  if (error) return <p className="text-danger">{error}</p>;

  return (
    <div>
      <h3>User List</h3>

      <table border="1" className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>

              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => setEditUser(user)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => {
                    if (window.confirm("Delete this user?")) {
                      dispatch(deleteUser(user.id));
                    }
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {users.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center">
                No Users Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default UserList;