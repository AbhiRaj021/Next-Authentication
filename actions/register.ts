"use server";

import * as z from 'zod';
import bcrypt from 'bcrypt';

import { RegisterSchema } from '@/schemas';
import { getuserByEmail } from '@/data/user';
import { db } from '@/lib/db';

export const register = async (values: z.infer<typeof RegisterSchema>) => {

    const validateFields = RegisterSchema.safeParse(values);

    if (!validateFields.success) {
        return { error: "Invalid fields!" };
    }

    const { email, password, name } = validateFields.data;

    //giving salt rounds as 10, which is default value
    const hashedPassword = await bcrypt.hash(password, 10);

    // confirm email is not taken already
    const existingUser = await getuserByEmail(email);
    if (existingUser) {
        return { error: "Email already in use!" };
    }

    await db.user.create({
        data: {
            name,
            email,
            password: hashedPassword
        }
    })

    // TODO : send verification token email

    return {
        success: "User created!"
    
    }
}