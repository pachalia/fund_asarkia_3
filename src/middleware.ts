import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-url", request.url);
    if (
        request.nextUrl.pathname === "/civil" &&
        !request.nextUrl.pathname.startsWith("/civil/1")
    ) {
        return NextResponse.redirect(new URL("/civil/1", request.url));
    }
    if (
        request.nextUrl.pathname === "/blog" &&
        !request.nextUrl.pathname.startsWith("/blog/1")
    ) {
        return NextResponse.redirect(new URL("/blog/1", request.url));
    }
    if (
        request.nextUrl.pathname === "/culture" &&
        !request.nextUrl.pathname.startsWith("/culture/1")
    ) {
        return NextResponse.redirect(new URL("/culture/1", request.url));
    }
    if (
        request.nextUrl.pathname === "/video" &&
        !request.nextUrl.pathname.startsWith("/video/1")
    ) {
        return NextResponse.redirect(new URL("/video/1", request.url));
    }
    return NextResponse.next({
        request: {
            headers: requestHeaders,
        },
    });
}

