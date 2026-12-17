import "server-only";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { getPrisma } from "@/lib/prisma";


export const auth = betterAuth({
    database: prismaAdapter(getPrisma(), {
        provider: "postgresql",
    }),


    emailAndPassword: {
        enabled: true,
        autoSignIn: false,
    },


    user: {
        modelName: "usuario",
        fields: {
            name: "nombre",
            emailVerified: "emailVerificado",
            image: "imagen",
            createdAt: "creadoEn",
            updatedAt: "actualizadoEn",
        },
        additionalFields: {
            rol: {
                type: "string",
                required: false,
                defaultValue: "USUARIO",
                input: false,
            },
        },
    },
});