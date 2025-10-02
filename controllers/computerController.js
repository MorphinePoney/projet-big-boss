const { PrismaClient } = require("../generated/prisma/client")
const prisma = new PrismaClient()

exports.registerComputer = async (req, res) => {
    res.render("pages/registercomputer.twig", {
    })
}

exports.addComputer = async(req,res)=>{
    try {
        const computer = await prisma.computer.create({
            data:{
                macAddress : req.body.macAddress,
                name:req.body.name,
                ceoId : req.session.ceo.id
            }
        })
        res.redirect("/home")
    } catch (error) {
        console.log("Erreur validation ordinateur:", error.details || error.message)

        res.render("pages/registercomputer.twig", {
            errors: error.details || {},
            values: req.body
        })
    }
}

exports.displayProfil = async (req,res)=>{
    try {
        const computer = await prisma.computer.findUnique({
            where:{
                id: parseInt(req.params.id)
            }
        })
        if (!computer) {
            throw new Error("Ordinateur introuvable")
        }
        res.render("pages/registercomputer.twig",{
            computer : computer
        })
    } catch (error) {
        res.redirect("/home")
    }
}

exports.updateComputer = async (req,res)=>{
    try {
        const updatedComputer = await prisma.computer.update({
            where : {
                id : parseInt(req.params.id)
            },
            data :{
                macAddress : req.body.macAddress,
                name : req.body.name
            }
        })
        res.redirect("/home")
    } catch (error) {
        res.render("pages/registercomputer.twig",{
            errors : errors.details|| { global: "Erreur lors de la mise à jour de l'ordinateur" },
            values : req.body,
            computer : {id:req.params.macAddress}
        })
    }
}

exports.deleteComputer = async (req,res)=>{
    try {
        await prisma.computer.delete({
            where:{
                id:parseInt(req.params.id)
            }
        })
        res.redirect("/home")
    } catch (error) {
        
    }
}

exports.assignComputer= async(req,res)=>{
    try {
        const employeId = parseInt(req.params.employeId)
        if (req.body.computerId && req.body.computerId.trim()!=="") {
            await prisma.employe.update({
                where : {
                    id: employeId
                },
                data:{
                    computer:{
                        connect:{
                            id:parseInt(req.body.computerId)
                        }
                    }
                }
            })
        }else{
            await prisma.employe.update({
                where:{id:employeId},
                data:{computer:{disconnect:true}}
            })
        }
        res.redirect("/home")
    } catch (error) {
        
    }
}

