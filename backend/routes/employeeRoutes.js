const express = require("express");
const router = express.Router();
const controller = require("../controllers/employeeController");

router.get("/", controller.getEmployees);
router.post("/", controller.addEmployee);
router.delete("/:id", controller.deleteEmployee);
router.put("/:id", controller.updateEmployee);

module.exports = router;