import * as z from 'zod'

export const LoginSchema = z.object({
    email: z.string().email({
        // TODO add exclusive zod message
        message: "Entered Email is invalid"
    }),
    password: z.string().min(6, {
        message: "Password is required"
    }),
});


export const RegisterSchema = z.object({
    email: z.string().email({
        // TODO add exclusive zod message
        message: "Entered Email is invalid"
    }),
    password: z.string().min(8, {
        message: "Minimum 8 characters required"
    }),
    name: z.string().min(4, {
        message: "Name is required"
    }),
});