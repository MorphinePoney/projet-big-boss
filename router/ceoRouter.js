const ceoRouter = require("express").Router()
const ceoController = require ("../controllers/ceoController")
const authGuard = require("../middleware/services/authGuard")

ceoRouter.get("/register",ceoController.displayRegister)
ceoRouter.post("/register",ceoController.postCeo)
ceoRouter.get("/login",ceoController.displayLogin)
ceoRouter.post("/login",ceoController.login)
ceoRouter.get("/home",authGuard,ceoController.displayHome)
ceoRouter.get("/logout",ceoController.logout)
ceoRouter.get("/displayProfil/:id",authGuard,ceoController.displayProfil)
ceoRouter.post("modifyProfil",authGuard,ceoController.modifyProfil)
ceoRouter.get("/calendar",authGuard,ceoController.displayCalendar)




module.exports = ceoRouter