const db = require("../db");

// GET
exports.getEmployees = (req, res) => {
  db.query("SELECT * FROM employees", (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
};

// POST
exports.addEmployee = (req, res) => {
  const { name, email, position, salary } = req.body;

  db.query(
    "INSERT INTO employees (name, email, position, salary) VALUES (?, ?, ?, ?)",
    [name, email, position, salary],
    (err) => {
      if (err) return res.json(err);
      res.json({ message: "Added" });
    }
  );
};

// DELETE
exports.deleteEmployee = (req, res) => {
  db.query(
    "DELETE FROM employees WHERE id = ?",
    [req.params.id],
    (err) => {
      if (err) return res.json(err);
      res.json({ message: "Deleted" });
    }
  );
};

// UPDATE (EDIT) ✅ MAIN PART
exports.updateEmployee = (req, res) => {
  const { name, email, position, salary } = req.body;

  const sql =
    "UPDATE employees SET name=?, email=?, position=?, salary=? WHERE id=?";

  db.query(
    sql,
    [name, email, position, salary, req.params.id],
    (err, result) => {
      if (err) return res.json(err);

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Employee not found" });
      }

      res.json({ message: "Updated Successfully" });
    }
  );
};