'use client'

import css from './SignUpPage.module.css';
import { register } from '@/lib/api/clientApi';
import { useRouter } from "next/navigation";
import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { isAxiosError } from 'axios';
import { useAuthStore } from "@/lib/store/authStore";

const SignUp = () => {
    const [error, setError] = useState("");
    const router = useRouter();
    const setUser = useAuthStore((state) => state.setUser);
    const mutation = useMutation({
        mutationFn: register,
        onSuccess: (user) => {
                setUser(user);
                router.push("/profile");
        },
        onError: (error) => {
            const message = isAxiosError(error) ? error.response?.data?.message ?? "Registration failed."
                : "Something went wrong. Please try again.";
            setError(message);
        }
    })

    const handleSubmit = (formData: FormData) => {
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");
      mutation.mutate({ email, password });
    };
    
    return (
        <main className={css.mainContent}>
  <h1 className={css.formTitle}>Sign up</h1>
	<form className={css.form} action={handleSubmit}>
    <div className={css.formGroup}>
      <label htmlFor="email">Email</label>
      <input id="email" type="email" name="email" className={css.input} required />
    </div>

    <div className={css.formGroup}>
      <label htmlFor="password">Password</label>
      <input id="password" type="password" name="password" className={css.input} required />
    </div>

    <div className={css.actions}>
      <button type="submit" className={css.submitButton} disabled={mutation.isPending}>
         {mutation.isPending ? "Registering…" : "Register"}
    </button>
    </div>
    {error && <p className={css.error}>{error}</p>}
  </form>
</main>
    )
}

export default SignUp;