import { os } from '@orpc/server'
import * as v from 'valibot'

export const postAuthLogout = os
  .route({
    method: 'POST',
    path: '/auth/logout',
    summary: 'Revoke the current API session',
    description:
      "Flags the api_sessions row matching the token's jti as revoked — the JWT is then rejected on every endpoint until it expires. Legacy tokens without a session row invalidate the user's single legacy API session instead.",
    successDescription: 'Session revoked',
  })
  .output(v.partial(v.object({ error: v.boolean(), message: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
