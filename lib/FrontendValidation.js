import * as z from "zod"

export const formSchema = z.object({
    email: z
        .string()
        .min(6, "email must be at least 6 characters.")
        .max(100, "email character limit reached!"),
    password: z
        .string()
        .min(6, "Password must be atleast 6 character long!")
        .max(50, "Limitation exceeded of password!"),
})

export const registerSchema = z.object({
    username: z
        .string()
        .min(3, "Username is required")
        .max(30, "Username character has been limited!"),
    email: z
        .string()
        .min(6, " email must be at least 6 characters.")
        .max(40, "email character limit reached!"),
    password: z
        .string()
        .min(6, "Password must be atleast 6 character long!")
        .max(50, "Limitation exceeded of password!"),
})