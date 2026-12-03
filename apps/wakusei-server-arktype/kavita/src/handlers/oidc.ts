import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOidcLogin = os
  .route({ method: 'GET', path: '/Oidc/login', tags: ['Oidc'] })
  .input(type({ 'returnUrl?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOidcLogout = os
  .route({ method: 'GET', path: '/Oidc/logout', tags: ['Oidc'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
