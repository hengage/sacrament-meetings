import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { authConfig } from "./auth.config";

const LoginSchema = z.object({
  email: z.email(),
  password: z.string().min(6),
});

export const { auth, handlers, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsedCredentials = LoginSchema.safeParse(credentials);

        if (!parsedCredentials.success) {
          return null;
        }

        const bishopricEmail = process.env.BISHOPRIC_EMAIL;
        const bishopricPasswordHash = process.env.BISHOPRIC_PASSWORD_HASH;

        if (!bishopricEmail || !bishopricPasswordHash) {
          return null;
        }

        const { email, password } = parsedCredentials.data;
        const emailMatches = email.toLowerCase() === bishopricEmail.toLowerCase();
        const passwordMatches = await bcrypt.compare(password, bishopricPasswordHash);

        if (!emailMatches || !passwordMatches) {
          return null;
        }

        return {
          id: "bishopric-user",
          name: "Ward Leader",
          email: bishopricEmail,
        };
      },
    }),
  ],
});
