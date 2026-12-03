import { os } from '@orpc/server'
import * as z from 'zod'
import { LoginSchema, TokenBodySchema, TokenSchema, TtlSchema } from '../components'

export const postAuthObtain = os
  .route({
    method: 'POST',
    path: '/auth/obtain/',
    tags: ['Login'],
    summary: 'Authenticate user',
    description:
      'The received token should be used for authenticated requests by including in the Authorization header as `Authorization: JWT <token>`.\n',
    successDescription: 'Token and respective time to live',
  })
  .input(LoginSchema)
  .output(z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthRefresh = os
  .route({
    method: 'POST',
    path: '/auth/refresh/',
    tags: ['Login'],
    summary: 'Replace token with a new one',
    successDescription: 'Token and respective time to live',
  })
  .input(z.object({ token: TokenBodySchema.exactOptional() }))
  .output(z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthRevoke = os
  .route({
    method: 'POST',
    path: '/auth/revoke/',
    tags: ['Login'],
    summary: 'Revoke a token',
    successDescription: 'Token and respective time to live',
  })
  .input(z.object({ token: TokenBodySchema.exactOptional() }))
  .output(z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthVerify = os
  .route({
    method: 'POST',
    path: '/auth/verify/',
    tags: ['Login'],
    summary: 'Verify a token',
    description: 'Check for the validity of a user token.\n',
    successDescription: 'Token and respective time to live',
  })
  .input(z.object({ token: TokenBodySchema.exactOptional() }))
  .output(z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
