const { PrismaClient } = require("../generated/prisma/client")
const hashExtension = require("../middleware/extensions/hashPassword")
const validateCeo = require("../middleware/extensions/validateceo")
const bcrypt = require("bcrypt")
const prisma = new PrismaClient().$extends(validateCeo).$extends(hashExtension)

exports.displayRegister = async (req, res) => {
    res.render("pages/register.twig")
}

exports.postCeo = async (req, res) => {
    try {
        if (req.body.password == req.body.confirmpassword) {
            const ceo = await prisma.ceo.create({
                data: {
                    companyName: req.body.companyName,
                    siret: req.body.siret,
                    password: req.body.password,
                    directorName: req.body.directorName
                }
            })
            res.redirect("/login")
        } else {
            const error = new Error("Mot de passe non similaires")
            error.confirm = error.message
            throw error
        }
    } catch (error) {
        console.log(error);

        res.render("pages/register.twig", {
            error: error.details,
            confirmError: error.confirm ? error.confirm : null
        })
    }
}

exports.displayLogin = async (req, res) => {
    res.render("pages/login.twig")
}

exports.login = async (req, res) => {
    try {
        const ceo = await prisma.ceo.findUnique({
            where: {
                siret: req.body.siret
            }
        })

        if (ceo) {
            if (bcrypt.compareSync(req.body.password, ceo.password)) {
                req.session.ceo = ceo
                res.redirect("/home")
            } else {
                throw { password: "Mot de passe incorrect" }
            }
        }
    } catch (error) {
        console.log(error);

        res.render("pages/login.twig", {
            error: error
        })
    }
}

exports.displayHome = async (req, res) => {
    const ceo = await prisma.ceo.findUnique({
        where: {
            id: req.session.ceo.id
        }
    })

    res.render("pages/home.twig", {
        ceo: ceo,
        errorDelete: req.session.errorRequest
    }
    );
}

exports.logout = async (req, res) => {
    req.session.destroy()
    res.redirect("/login")
}

exports.displayProfil = async (req, res) => {
    const ceo = req.session.ceo
    res.render("pages/register.twig", {
        ceo: ceo
    })
}

exports.modifyProfil = async (req, res) => {
    try {
        const ceo = req.session.ceo
        await prisma.ceo.update({
            where: {
                id: ceo.id
            },
            data: {
                companyName: req.body.companyName,
                siret: req.body.siret,
                password: req.body.password,
                directorName: req.body.directorName
            }
        })
        req.session.ceo = ceo
        res.redirect("/home")
    } catch (error) {
        console.log(error);

        res.render("pages/register.twig", {
            error: error
        })
    }
}
