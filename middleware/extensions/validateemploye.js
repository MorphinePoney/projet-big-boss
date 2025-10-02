const { Prisma } = require('@prisma/client')
const bcrypt = require('bcrypt')

module.exports = Prisma.defineExtension({
    name: "employeValidateExtension",
    query: {
        employe: {
            $allOperations: async ({ model, operation, args, query }) => {
                const errors = {}
                if (operation === "create" || operation === "update") {
                    if (!/^[\p{L}\s'-]{2,50}$/u.test(args.data.lastName)) {
                        errors.lastName = "Nom invalide"
                    }
                    if (!/^[\p{L}\s'-]{2,50}$/u.test(args.data.firstName)) {
                        errors.firstName = "Prenom invalide"
                    }
                    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(args.data.mail)) {
                        errors.mail = "Mail invalide"
                    }
                    if (operation === "create") {
                        if (!/^.{6,}$/.test(args.data.password)) {
                            errors.password = "Mot de passe invalide"
                        }
                    }
                    if (operation === "update") {
                        if (typeof args.data.password === "string") {
                            if (args.data.password.trim() === "") {
                                delete args.data.password;
                            } else if (!/^.{6,}$/.test(args.data.password)) {
                                errors.password = "Mot de passe invalide";
                            }
                        } else {
                            delete args.data.password;
                        }
                    }

                    if (args.data.age && !/^[0-9]{1,3}$/.test(args.data.age.toString())) {
                        errors.age = "Age invalide"
                    }
                }
                if (Object.keys(errors).length > 0) {
                    const error = new Error("Erreur de validation")
                    error.details = errors
                    throw error

                }
                return query(args)
            }

        }
    }
}
)