import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import User from "@/models/User";
import DbConnection from "@/lib/connection";

export const POST = async (request) => {
    try {
        const body = await request.json();

        const { username, email, password } = body;

        await DbConnection()

        const existUser = await User.findOne({ email });
        if (existUser) {
            return NextResponse.json(
                { message: "User already exists" },
                { status: 409 }
            );
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        // If role is not provided, we do NOT set it explicitly, so Mongoose/Schema ka default use hoga
        const userPayload = {
            username,
            email,
            password: hashedPassword,
            role: 'tailor'
        };


        const user = await User.create(userPayload);

        return NextResponse.json(
            { message: "User registered successfully", user },
            { status: 201 }
        );

    } catch (err) {
        return NextResponse.json(
            { message: "Server error", error: err.message || 'Api Failed' }, // json
            { status: 500 } // status 
        );
    }
};