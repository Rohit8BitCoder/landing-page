import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // Refresh session if expired - required for Server Components
  const { data: { session } } = await supabase.auth.getSession()
  
  // Also try to get user directly as fallback
  const { data: { user } } = await supabase.auth.getUser()

  // Temporarily disable middleware authentication to test
  // Check if the route is protected (exclude login and signup pages)
  if (false && request.nextUrl.pathname.startsWith('/admin') && 
      !request.nextUrl.pathname.startsWith('/admin/login') && 
      !request.nextUrl.pathname.startsWith('/admin/signup')) {
    console.log('Middleware: Checking auth for path:', request.nextUrl.pathname)
    console.log('Middleware: Session found:', !!session)
    console.log('Middleware: User from session:', !!session?.user)
    console.log('Middleware: User from getUser:', !!user)
    
    // Check both session and user
    const isAuthenticated = (session?.user || user)
    
    if (!isAuthenticated) {
      console.log('Middleware: No authentication found, redirecting to login')
      return NextResponse.redirect(new URL('/admin/login', request.url))
    } else {
      console.log('Middleware: User authenticated, allowing access')
    }
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - admin/login and admin/signup
     * Feel free to modify this pattern to include more paths.
     */
    '/((?!_next/static|_next/image|favicon.ico|admin/login|admin/signup|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
