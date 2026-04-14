import { useState, useEffect } from "react";

export default function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "",
  });

  const [data, setData] = useState([]);
  const [editId, setEditId] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem("users")) || [];
    setData(storedData);
  }, []);

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(data));
  }, [data]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  // -- Form validation --
  const validate = () => {
    let newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Invalid email";
    }

    if (!form.role.trim()) {
      newErrors.role = "Role is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleEdit = (user) => {
    setForm({
      name: user.name,
      email: user.email,
      role: user.role,
    });

    setEditId(user.id);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    if (editId) {
      const updatedData = data.map((user) =>
        user.id === editId ? { ...form, id: editId } : user,
      );

      setData(updatedData);
      setEditId(null);
    } else {
      const newUser = {
        id: Date.now(),
        ...form,
      };

      setData([...data, newUser]);
    }

    setForm({
      name: "",
      email: "",
      role: "",
    });

    setErrors({});
  };

  const handleDelete = (id) => {
    const updatedData = data.filter((user) => user.id !== id);
    setData(updatedData);
  };

  return (
    <div>
      <h2>User Management</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          name="name"
          value={form.name}
          onChange={handleChange}
        />
        <p>{errors.name}</p>

        <input
          type="email"
          placeholder="Enter Email"
          name="email"
          value={form.email}
          onChange={handleChange}
        />
        <p>{errors.email}</p>

        <input
          type="text"
          placeholder="Enter Role"
          name="role"
          value={form.role}
          onChange={handleChange}
        />
        <p>{errors.role}</p>

        <button type="submit">{editId ? "Update User" : "Add User"}</button>
      </form>

      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan="4">No users found</td>
            </tr>
          ) : (
            data.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>
                  <button onClick={() => handleDelete(user.id)}>Delete</button>
                  <button onClick={() => handleEdit(user)}>Edit</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
