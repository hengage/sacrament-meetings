import type { NextAuthConfig } from "next-auth";

function isProtectedRoute(pathname: string) {
  return pathname === "/meetings/new" || pathname.endsWith("/edit");
}

export const authConfig = {
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = Boolean(auth?.user);
      const isLoginPage = nextUrl.pathname === "/login";

      if (isProtectedRoute(nextUrl.pathname)) {
        return isLoggedIn;
      }

      if (isLoggedIn && isLoginPage) {
        return Response.redirect(new URL("/meetings/new", nextUrl));
      }

      return true;
    },
  },
  providers: [],
} satisfies NextAuthConfig;
