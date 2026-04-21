import { useEffect, useState } from "react";

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);

  // GET users
  const getUsers = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");

      if (!res.ok) throw new Error("Failed to fetch");

      const data = await res.json();
      setUsers(data);
    } catch (err) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  // ADD / UPDATE user
  const handleAddOrUpdate = () => {
    if (!name.trim()) return;

    if (editId) {
      // UPDATE
      setUsers((prev) =>
        prev.map((user) =>
          user.id === editId ? { ...user, name: name } : user,
        ),
      );
      setEditId(null);
    } else {
      // ADD
      const newUser = {
        id: Date.now(),
        name: name,
      };

      setUsers((prev) => [...prev, newUser]);
    }

    setName("");
  };

  // DELETE user
  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
  };

  // EDIT user
  const handleEdit = (user) => {
    setName(user.name);
    setEditId(user.id);
  };

  if (loading) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  if (error)
    return <h2 style={{ textAlign: "center", color: "red" }}>{error}</h2>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>CRUD User Manager</h1>

      {/* INPUT */}
      <div style={styles.inputBox}>
        <input
          style={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter user name"
        />

        <button
          style={{
            ...styles.addBtn,
            background: editId ? "#ffc107" : "#28a745",
            color: editId ? "#070604" : "#fff",
          }}
          onClick={handleAddOrUpdate}
        >
          {editId ? "Update" : "Add"}
        </button>
      </div>

      {/* RELOAD */}
      <button style={styles.reloadBtn} onClick={getUsers}>
        Reload Users
      </button>

      {/* LIST */}
      <div style={styles.list}>
        {users.map((user) => (
          <div key={user.id} style={styles.card}>
            <span>{user.name}</span>

            <div style={{ display: "flex", gap: "5px" }}>
              <button style={styles.editBtn} onClick={() => handleEdit(user)}>
                Edit
              </button>

              <button
                style={styles.deleteBtn}
                onClick={() => deleteUser(user.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 🎨 SIMPLE CLEAN DESIGN */
const styles = {
  container: {
    maxWidth: "500px",
    margin: "50px auto",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 0 15px rgba(0,0,0,0.1)",
    fontFamily: "Arial",
    background: "#fff",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
  },
  inputBox: {
    display: "flex",
    gap: "10px",
    marginBottom: "15px",
  },
  input: {
    flex: 1,
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "6px",
  },
  addBtn: {
    padding: "10px 15px",
    background: "#28a745",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  reloadBtn: {
    width: "100%",
    marginBottom: "15px",
    padding: "10px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  card: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px",
    border: "1px solid #eee",
    borderRadius: "8px",
  },
  editBtn: {
    background: "#ffc107",
    border: "none",
    padding: "5px 10px",
    cursor: "pointer",
    borderRadius: "5px",
  },
  deleteBtn: {
    background: "#dc3545",
    color: "#fff",
    border: "none",
    padding: "5px 10px",
    cursor: "pointer",
    borderRadius: "5px",
  },
};
