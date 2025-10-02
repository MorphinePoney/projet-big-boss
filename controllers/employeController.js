const { PrismaClient } = require("../generated/prisma/client")
const hashExtension = require("../middleware/extensions/hashPassword")
const bcrypt = require("bcrypt")
const validateemploye = require("../middleware/extensions/validateemploye")
const prisma = new PrismaClient().$extends(validateemploye).$extends(hashExtension)

exports.registerEmploye = async (req, res) => {
    res.render("pages/registeremploye.twig", {
        ceo : req.session.ceo
    })
}

exports.addEmploye = async (req, res) => {
    try {
        const employe = await prisma.employe.create({
            data: {
                lastName: req.body.lastName,
                firstName: req.body.firstName,
                mail: req.body.mail,
                password: req.body.password,
                age: req.body.age ? parseInt(req.body.age) : null,
                gender: req.body.gender,
                ceoId: req.ceo.id
            }
        })
        res.redirect("/home")

    } catch (error) {
        console.log("Erreur validation employé:", error.details || error.message)

        res.render("pages/registeremploye.twig", {
            errors: error.details || {},
            values: req.body
        })
    }
}


exports.displayProfil = async (req, res) => {

    try {
        const employe = await prisma.employe.findUnique({
            where: {
                id: parseInt(req.params.id)
            }
        })
        if (!employe) {
            throw new Error("Employé introuvable")
        }

        res.render("pages/registeremploye.twig", {
            employe: employe
        })
    } catch (error) {
        res.redirect("/home")
    }

}

exports.updateProfil = async (req, res) => {
    try {

        const updateData = {
            lastName: req.body.lastName,
            firstName: req.body.firstName,
            mail: req.body.mail,
            age: req.body.age ? parseInt(req.body.age) : null,
            gender: req.body.gender ? req.body.gender : null,


        }
        if (req.body.password && req.body.password.trim() !== "") {
            updateData.password = req.body.password
        }
        await prisma.employe.update({
            where: {
                id: parseInt(req.params.id)
            },
            data: updateData
        })
        res.redirect("/home")
    } catch (error) {
        res.render("pages/registeremploye.twig", {
            errors: error.details,
            values: req.body,
            employe: { id: req.params.id }
        });
    }
}

exports.deleteEmploye = async (req, res) => {
    try {
        await prisma.employe.delete({
            where: {
                id: parseInt(req.params.id)
            }
        })
        res.redirect("/home")
    } catch (error) {

    }
}
