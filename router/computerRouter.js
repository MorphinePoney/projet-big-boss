const computerRouter = require("express").Router()
const computerController = require("../controllers/computerController")
const authGuard = require("../middleware/services/authGuard")

computerRouter.get("/addComputer",authGuard,computerController.registerComputer)
computerRouter.post("/addComputer",authGuard,computerController.addComputer)
computerRouter.get("/computer/profil/:id",authGuard,computerController.displayProfil)
computerRouter.post("/computer/profil/:id",authGuard,computerController.updateComputer)
computerRouter.get("/deleteComputer/:id",authGuard,computerController.deleteComputer)
computerRouter.post("/assign-computer/:employeId", authGuard, computerController.assignComputer)


module.exports = computerRouter