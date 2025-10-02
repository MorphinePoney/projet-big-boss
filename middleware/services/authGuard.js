const { PrismaClient } = require("../../generated/prisma/client")
const prisma = new PrismaClient()

const authGuard = async (req, res, next) => {
    if (req.session.ceo) {
        const ceo = await prisma.ceo.findUnique({
            where: {
                id: req.session.ceo.id
            }

        })
        if (ceo) {
            req.ceo = ceo
            return next()
        }
        throw new Error("Utilisateur non connecté")
    } else {
        res.redirect("/login")
    }
}

module.exports = authGuard
