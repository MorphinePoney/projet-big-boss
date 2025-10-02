const { Prisma } = require('@prisma/client')

module.exports = Prisma.defineExtesion({
    name: "computerValidateExtension",
    query: {
        computer: {
            $allOperations: async ({ model, operation, args, query }) => {
                const errors={ }
                if (!/^(?:(?:[0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}|(?:[0-9A-Fa-f]{4}\.){2}[0-9A-Fa-f]{4}|[0-9A-Fa-f]{12})$/.test(args.data.macAddress)) {
                    errors.macAddress = "Adresse mac invalide"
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
})