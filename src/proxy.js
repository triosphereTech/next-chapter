import { NextResponse } from "next/server";

const CREDENTIAL_HEADERS = [
  "authorization",
  "cookie",
  "cookie2",
  "proxy-authorization",
  "x-api-key",
  "x-auth-token",
  "x-vercel-protection-bypass",
  "x-vercel-set-bypass-cookie",
];

export function proxy(request) {
  const requestHeaders = new Headers(request.headers);
  for (const header of CREDENTIAL_HEADERS) requestHeaders.delete(header);

  const trustedIp =
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",", 1)[0].trim();
  if (trustedIp) requestHeaders.set("x-forwarded-for", trustedIp);
  else requestHeaders.delete("x-forwarded-for");

  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/blog", "/blog/:path*"],
};
