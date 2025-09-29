const {Prisma} = require("@prisma/client")
const bcrypt   = require("bcrypt")

module.exports=Prisma.defineExtension({
    name : "HashPAsswordExtension",
    query:{
        $allOperations : async ({model,operation,args,query})=>{
            if (operation === "create" || operation === "update") {
                 const hashedPassword = bcrypt.hashSync(args.data.password,12)
            args.data.password = hashedPassword
            return query(args)
            }
           
        }
    }
})