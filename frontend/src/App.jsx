import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import EmployeeList from "./pages/EmployeeList";
import AddEmployee from "./pages/AddEmployee";

function App() {
  return (
    <Router>
      <div style={styles.app}>

        {/* HEADER */}
        <header style={styles.header}>
          <h2 style={styles.title}>👨‍💼 Employee Management System</h2>

          <nav style={styles.nav}>
            <Link to="/" style={styles.link}>📋 Employee List</Link>
            <Link to="/add" style={styles.link}>➕ Add Employee</Link>
          </nav>
        </header>

        {/* PAGE CONTENT */}
        <div style={styles.container}>
          <Routes>
            <Route path="/" element={<EmployeeList />} />
            <Route path="/add" element={<AddEmployee />} />
          </Routes>
        </div>

      </div>
    </Router>
  );
}

export default App;

/* 🎨 STYLES */
const styles = {
  app: {
    fontFamily: "Arial",
    backgroundColor: "rgb(162 193 239)",
    minHeight: "100vh"
  },

  header: {
    backgroundColor: "#1e293b",
    padding: "15px 25px",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 2px 10px rgba(0,0,0,0.2)"
  },

  title: {
    margin: 0,
    fontSize: "20px"
  },

  nav: {
    display: "flex",
    gap: "15px"
  },

  link: {
    color: "white",
    textDecoration: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    backgroundColor: "#334155",
    transition: "0.3s"
  },

  container: {
    padding: "20px"
  }
};