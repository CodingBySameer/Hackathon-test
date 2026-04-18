'use client'

import React from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm, Controller } from "react-hook-form"
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { formSchema } from '@/lib/FrontendValidation'

import { signIn } from 'next-auth/react';


const Login_Page = () => {
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: ""
    },
  })

  async function onSubmit(data) {
    const res = await signIn("credentials", {
      ...data,
      redirect: true
    });

    if (res?.error) {
      setError("Invalid email or password");
    }
  }

  return (
    <div className='bg-background flex items-center justify-center h-screen'>
      <Card className="w-full sm:max-w-lg">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Log In to Your Account</CardTitle>
          <CardDescription className='text-center mt-2'>
            Sign in to access your personalized dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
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
                      placeholder='Enter your email'
                      required
                      className='py-5 sm:py-6'
                    />
                    {fieldState.invalid && FieldError && <FieldError errors={[fieldState.error]} />}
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
                      placeholder='Password'
                      required
                      className='py-5 sm:py-6'
                    />
                    {fieldState.invalid && FieldError && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />
              <Button
                className="w-full h-12 "
                type="submit"
              >
                Login
              </Button>

              <div className="flex items-center gap-2 w-full">
                <Separator className="flex-1" />
                <span className="px-4 text-muted-foreground text-sm select-none">or</span>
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
            >
              <FaGithub className="text-lg" />
              <span>GitHub</span>
            </Button>
            <Button
              className="w-full sm:w-1/2 h-12 flex items-center justify-center gap-2"
              type="button"
              onClick={() => {
                signIn("google");
              }}
      
            >
              <FcGoogle className="text-lg" />
              <span>Google</span>
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}

export default Login_Page