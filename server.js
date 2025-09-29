const express = require("express")
const session = require("express-session")
const ceoRouteur = require("./router/ceoRouter")





const app = express()
app.use(session({
    secret:"azerty",
    resave:true,
    saveUninitialized: true
}))
app.use(express.static("publics"))
app.use(express.urlencoded({extended: true}))
app.use(ceoRouteur)





app.listen(3001, (err)=>{
    console.log(!err ? "connecté au serveur" : err);
    
})