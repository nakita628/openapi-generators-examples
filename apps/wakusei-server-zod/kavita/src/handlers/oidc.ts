import { os } from '@orpc/server'
import * as z from 'zod'

export const getOidcLogin = os
  .route({ method: 'GET', path: '/Oidc/login', tags: ['Oidc'] })
  .input(z.object({ returnUrl: z.string().default('/').exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOidcLogout = os
  .route({ method: 'GET', path: '/Oidc/logout', tags: ['Oidc'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
