import { os } from '@orpc/server'
import * as v from 'valibot'

export const getOidcLogin = os
  .route({ method: 'GET', path: '/Oidc/login', tags: ['Oidc'] })
  .input(v.object({ returnUrl: v.optional(v.optional(v.string(), '/')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOidcLogout = os
  .route({ method: 'GET', path: '/Oidc/logout', tags: ['Oidc'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
