'use client'

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Field,
    FieldGroup,
    FieldLabel,
    FieldError,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useForm, Controller } from "react-hook-form";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "@/lib/FrontendValidation";
import { signIn } from "next-auth/react";
import axios from "axios";
import { useRouter } from "next/navigation";


const Register_Page = () => {
    const [msg, setMsg] = useState('');
    const router = useRouter()
    const [loading, setLoading] = useState(false);

    const form = useForm({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            username: "",
            email: "",
            password: "",
        },
    });

    async function onSubmit(data) {
        setMsg("");
        setLoading(true);
        try {
            const res = await axios.post('/api/auth/register', data);
            setMsg("Account created! Redirecting...");
            // Optionally: Automatically log in the user after registration
            setTimeout(() => {
                res.data && router.push('/login')
            }, 1200);
        } catch (error) {
            // Improving error handling
            if (axios.isAxiosError(error) && error.response) {
                setMsg(error.response.data?.message || "Registration failed.");
            } else {
                setMsg("An error occurred. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="dark text-foreground bg-background flex items-center justify-center min-h-screen">
            <Card className="w-full sm:max-w-lg">
                <CardHeader>
                    <CardTitle className="text-2xl text-center">
                        Register Your Account
                    </CardTitle>
                    <CardDescription className="text-center mt-2">
                        Create an account to access your personalized dashboard.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={form.handleSubmit(onSubmit)}>
                        <FieldGroup>
                            <Controller
                                name="username"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor={field.name}>Username</FieldLabel>
                                        <Input
                                            {...field}
                                            id={field.name}
                                            type="text"
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Enter your username"
                                            required
                                            className="py-5 sm:py-6"
                                            disabled={loading}
                                        />
                                        {fieldState.invalid && fieldState.error && (
                                            <FieldError errors={[fieldState.error]} />
                                        )}
                                    </Field>
                                )}
                            />
                            <Controller
                                name="email"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                                        <Input
                                            {...field}
                                            id={field.name}
                                            type="email"
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Enter your email"
                                            required
                                            className="py-5 sm:py-6"
                                            disabled={loading}
                                        />
                                        {fieldState.invalid && fieldState.error && (
                                            <FieldError errors={[fieldState.error]} />
                                        )}
                                    </Field>
                                )}
                            />
                            <Controller
                                name="password"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                                        <Input
                                            {...field}
                                            id={field.name}
                                            type="password"
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Password"
                                            required
                                            className="py-5 sm:py-6"
                                            disabled={loading}
                                        />
                                        {fieldState.invalid && fieldState.error && (
                                            <FieldError errors={[fieldState.error]} />
                                        )}
                                    </Field>
                                )}
                            />
                            <Button className="w-full h-12" type="submit" disabled={loading}>
                                {loading ? "Registering..." : "Register"}
                            </Button>

                            {!!msg && (
                                <div className={`mt-3 text-center text-sm ${msg.includes("created") ? "text-green-600" : "text-red-500"}`}>
                                    {msg}
                                </div>
                            )}

                            <div className="flex items-center gap-2 w-full my-4">
                                <Separator className="flex-1" />
                                <span className="px-4 text-muted-foreground text-sm select-none">
                                    or
                                </span>
                                <Separator className="flex-1" />
                            </div>
                        </FieldGroup>
                    </form>
                </CardContent>
                <CardFooter className="w-full flex justify-center">
                    <div className="w-full max-sm:flex-col flex items-center justify-center mx-1 gap-5 sm:gap-3">
                        <Button
                            className="w-full sm:w-1/2 h-12 flex items-center justify-center gap-2"
                            type="button"
                            variant="outline"
                            onClick={() => form.reset()}
                            disabled={loading}
                        >
                            <FaGithub className="text-lg" />
                            <span>GitHub</span>
                        </Button>
                        <Button
                            className="w-full sm:w-1/2 h-12 flex items-center justify-center gap-2"
                            type="button"
                            onClick={() => signIn("google")}
                            disabled={loading}
                        >
                            <FcGoogle className="text-lg" />
                            <span>Google</span>
                        </Button>
                    </div>  
                </CardFooter>
            </Card>
        </div>
    );
};

export default Register_Page;