const { Prisma } = require("@prisma/client")
const bcrypt = require("bcrypt")

module.exports = Prisma.defineExtension({
  name: "HashPasswordExtension",
  query: {
    $allOperations: async ({ model, operation, args, query }) => {
      if ((operation === "create" || operation === "update") && args.data.password) {
        if (typeof args.data.password === "string" && args.data.password.trim() !== "") {
          if (!args.data.password.startsWith("$2b$")) {
            const hashedPassword = bcrypt.hashSync(args.data.password, 12)
            args.data.password = hashedPassword
          }
        } else {
          
          delete args.data.password
        }
      }
      return query(args)
    },
  },
})
