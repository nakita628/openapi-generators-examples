import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.partial(v.object({ token: TokenSchema, ttl: TtlSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthRefresh = os
  .route({
    method: 'POST',
    path: '/auth/refresh/',
    tags: ['Login'],
    summary: 'Replace token with a new one',
    successDescription: 'Token and respective time to live',
  })
  .input(v.partial(v.object({ token: TokenBodySchema })))
  .output(v.partial(v.object({ token: TokenSchema, ttl: TtlSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthRevoke = os
  .route({
    method: 'POST',
    path: '/auth/revoke/',
    tags: ['Login'],
    summary: 'Revoke a token',
    successDescription: 'Token and respective time to live',
  })
  .input(v.partial(v.object({ token: TokenBodySchema })))
  .output(v.partial(v.object({ token: TokenSchema, ttl: TtlSchema })))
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
  .input(v.partial(v.object({ token: TokenBodySchema })))
  .output(v.partial(v.object({ token: TokenSchema, ttl: TtlSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
