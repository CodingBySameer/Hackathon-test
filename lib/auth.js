import NextAuth from "next-auth"
import { signInSchema } from "./BackendValidation"
import DbConnection from "./connection"
import User from "@/models/User"
import bcrypt from "bcryptjs"
import Google from "next-auth/providers/google"
import Credentials from "next-auth/providers/credentials"
import { NextResponse } from "next/server"


const authConfig = {
    providers: [
        Credentials({
            credentials: {
                email: {
                    type: "email",
                    label: "Email",
                    placeholder: "johndoe@gmail.com",
                },
                password: {
                    type: "password",
                    label: "Password",
                    placeholder: "*****",
                },
            },
      

            authorize: async (credentials) => {
                try {
                    if (!credentials?.email || !credentials?.password) {
                        return null;
                    }

                    const { email, password } = await signInSchema.parseAsync(credentials); // yeh error throw karta hai 
                    
                    await DbConnection();

                    const user = await User.findOne({ email });

                    if (!user) return null;

                    const isMatch = await bcrypt.compare(password, user.password);

                    if (!isMatch) return null;

                    return {
                        id: user._id.toString(),
                        username: user.username,
                        email: user.email,
                        image: user.image,
                        role: user.role
                    };

                } catch (err) {
                    console.log("AUTHORIZE ERROR:", err);
                    return null; // ❗ VERY IMPORTANT
                }
            }
        }),

        Google({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET
        })
    ],
    callbacks: {
        async authorized({ request, auth }) {
            // console.log(auth)
            const user = auth?.user;
            const pathname = request.nextUrl.pathname;
            const isAdmin = user?.role === 'admin';
            const isTailor = user?.role === 'tailor';
            const isOnLogin = pathname.startsWith('/login');
            const isOnRegister = pathname.startsWith('/register');
            const isOnAdminDashboard = pathname.startsWith('/admin/dashboard');
            const isOnTailorDashboard = pathname.startsWith('/tailor/dashboard');

            // console.log({
            //     pathname,
            //     isOnLogin,
            //     isOnRegister,
            //     user: !!user
            // });
            const authPathnames = isOnLogin || isOnRegister;

            if (user && authPathnames) {
                return NextResponse.redirect(
                    new URL(
                        isAdmin ? "/admin/dashboard" : "/tailor/dashboard",
                        request.nextUrl
                    )
                );
            }

            if (isOnTailorDashboard && isAdmin) {
                return NextResponse.redirect(new URL('/admin/dashboard', request.nextUrl));
            }

            if (isOnAdminDashboard && isTailor) {
                return NextResponse.redirect(new URL('/tailor/dashboard', request.nextUrl));
            }
            if (!user && (isOnTailorDashboard || isOnAdminDashboard)) {
                return false
            }

            return true;
        },
        // async signIn({ account, user }) {
        //     if (account?.provider === 'google') {
        //         await DbConnection();

        //         let DbUser = await User.findOne({ email: user?.email });

        //         if (!DbUser) {
        //             DbUser = await User.create({
        //                 username: user?.name, // user = {name : 'Sameer'}
        //                 email: user?.email,
        //                 image: user?.image,
        //                 role: 'tailor'  // user = {role : null or undefined} but in db it is set it to tailor ok 
        //             });
        //         }
        //         user.id = DbUser._id.toString()
        //         user.username = DbUser.username
        //         user.image = DbUser.image
        //         user.role = DbUser.role
        //     }
        //     return true;
        // },

        async signIn({ account, user }) {
            try {
                if (account?.provider === "google") {
                    await DbConnection();

                    if (!user?.email) return false;

                    let DbUser = await User.findOne({ email: user.email });

                    if (!DbUser) {
                        DbUser = await User.create({
                            username: user.name || "user",
                            email: user.email,
                            image: user.image,
                            role: "tailor",
                        });
                    }

                    user.id = DbUser._id.toString();
                    user.username = DbUser.username;
                    user.role = DbUser.role;
                    user.image = DbUser.image;
                }

                return true;
            } catch (err) {
                console.log("SIGNIN ERROR:", err);
                return false; // ❗ warna AccessDenied
            }
        },
        async jwt({ user, token }) {
            if (user) {
                token.id = user.id;
                token.username = user.username;
                token.email = user.email;
                if (user.image) {
                    token.image = user.image
                };
                token.role = user.role;
            }
            // console.log("TOKEN:", token);
            return token;
        },
        async session({ token, session }) {
            if (session?.user && token) {
                session.user.id = token.id;
                session.user.username = token.username;
                session.user.email = token.email;
                if (token.image) {
                    session.user.image = token.image
                };
                session.user.role = token.role;
            }
            console.log("SESSION:", session);
            return session;
        },

        // async redirect({ baseUrl, token }) {
        //     if (!token) return baseUrl;

        //     return token.role === "admin"
        //         ? `${baseUrl}/admin/dashboard`
        //         : `${baseUrl}/tailor/dashboard`;
        // },
    },
    sessions: {
        maxAge: 30 * 24 * 60 * 60,
        strategy: "jwt"
    },
    pages: {
        signIn: '/login',
        error: '/login'
    },
    secret: process.env.NEXT_SECRET
}

export const
    {
        handlers: { GET, POST },
        signIn,
        signOut,
        auth
    }
        = NextAuth(authConfig)