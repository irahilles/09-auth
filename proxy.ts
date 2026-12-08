import { NextRequest, NextResponse } from "next/server";
import { parseSetCookie } from "cookie";
import { checkSession } from "./lib/api/serverApi";

const privateRoutes = ["/profile", "/notes"];
const publicRoutes = ["/sign-in", "/sign-up"];

function matchesRoute(pathname: string, routes: string[]) {
  return routes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isPublicRoute = matchesRoute(pathname, publicRoutes);
  const isPrivateRoute = matchesRoute(pathname, privateRoutes);

  const accessToken = request.cookies.get("accessToken")?.value;
  const refreshToken = request.cookies.get("refreshToken")?.value;

  if (accessToken) {
    if (isPublicRoute) {
      return NextResponse.redirect(new URL("/", request.url));
    }

    return NextResponse.next();
  }

  if (refreshToken) {
    try {
      const sessionResponse = await checkSession();
      const setCookie = sessionResponse.headers["set-cookie"];
      const cookieHeaders = Array.isArray(setCookie)
        ? setCookie
        : setCookie
          ? [setCookie]
          : [];

      if (cookieHeaders.length > 0) {
        const response = isPublicRoute
          ? NextResponse.redirect(new URL("/", request.url))
          : NextResponse.next();

        for (const cookieHeader of cookieHeaders) {
          const { name, value, ...options } = parseSetCookie(cookieHeader);

          if (value) {
            request.cookies.set(name, value);
            response.cookies.set(name, value, options);
          }
        }

        return response;
      }
    } catch {
      // The session could not be refreshed; handle the route below.
    }
  }

  if (isPublicRoute) {
    return NextResponse.next();
  }

  if (isPrivateRoute) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/profile/:path*",
    "/notes/:path*",
    "/sign-in/:path*",
    "/sign-up/:path*",
  ],
};