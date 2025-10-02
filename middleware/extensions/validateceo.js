const { Prisma } = require('@prisma/client')
const bcrypt = require('bcrypt')

module.exports = Prisma.defineExtension({
    name : "ceoValidateExtension",
    query:{
        ceo: {
            
            $allOperations: async ({model,operation,args,query})=>{
                if (operation === "create" || operation === "update") {
                    const errors ={}

                if (!/^\d+$/.test(args.data.siret)) {
                    errors.siret = "Siret invalide"
                }
                if (!/^[\p{L}0-9\s\-'.,&()]{2,100}$/u.test(args.data.companyName)) {
                    errors.companyName = "Raison sociale invalide"
                }
                if (!/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/.test(args.data.password)) {
                    errors.password = "Mot de passe invalide"
                }
              
                if (Object.keys(errors).length > 0) {
                    const error = new Error("Erreur de validation")
                    error.details = errors
                    throw error;
                    
                }
                
                }
                return query(args)
            }
        }
    }
})