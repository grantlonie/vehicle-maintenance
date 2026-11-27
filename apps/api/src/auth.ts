import type { Context, Next } from 'hono'

/** Require Authelia identity from Caddy (Remote-User), or local DEV_BYPASS_AUTH. */
export async function requireRemoteUser(c: Context, next: Next) {
  const remoteUser = c.req.header('remote-user')?.trim()
  if (remoteUser) {
    c.set('remoteUser', remoteUser)
    await next()
    return
  }

  if (process.env.DEV_BYPASS_AUTH === 'true') {
    c.set('remoteUser', 'dev')
    await next()
    return
  }

  return c.json({ error: 'Authentication required' }, 401)
}
