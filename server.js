const express = require("express")
const session = require("express-session")
const ceoRouter = require("./router/ceoRouter")
const employeRouter = require("./router/employeRouter")
const computerRouter = require("./router/computerRouter")
const FileStore = require("session-file-store")(session);




const app = express()
app.use(session({
    store: new FileStore({
    path: "./sessions",  
    ttl: 36000 * 2,        
    retries: 1
  }),
    secret:process.env.SESSION_SECRET,
    resave:true,
    saveUninitialized: true
}))
app.use(express.static("publics"))
app.use(express.urlencoded({extended: true}))
app.use(ceoRouter)
app.use(employeRouter)
app.use(computerRouter)





app.listen(3001, (err)=>{
    console.log(!err ? "connecté au serveur" : err);
    
})