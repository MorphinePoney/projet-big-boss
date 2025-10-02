const employeRouter = require("express").Router()
const employeController = require ("../controllers/employeController")
const authGuard = require("../middleware/services/authGuard")


employeRouter.get("/addEmploye",authGuard,employeController.registerEmploye)
employeRouter.post("/addEmploye",authGuard,employeController.addEmploye)
employeRouter.get("/employes/profil/:id",authGuard,employeController.displayProfil)
employeRouter.post("/employes/profil/:id",authGuard,employeController.updateProfil)
employeRouter.get("/deleteEmploye/:id",authGuard,employeController.deleteEmploye)


module.exports = employeRouter