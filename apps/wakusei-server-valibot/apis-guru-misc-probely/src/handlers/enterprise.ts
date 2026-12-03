import { os } from '@orpc/server'
import * as v from 'valibot'
import { LoginSchema, TokenBodySchema, TokenSchema, TtlSchema } from '../components'

export const postEnterpriseAuthObtain = os
  .route({
    method: 'POST',
    path: '/enterprise/auth/obtain/',
    tags: ['Login'],
    summary: 'Enterprise user authentication',
    description:
      'The received token should be used for authenticated requests by including in the Authorization header as `Authorization: JWT <token>`.\n',
    successDescription: 'Token and respective time to live',
  })
  .input(LoginSchema)
  .output(v.partial(v.object({ token: TokenSchema, ttl: TtlSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnterpriseAuthRefresh = os
  .route({
    method: 'POST',
    path: '/enterprise/auth/refresh/',
    tags: ['Login'],
    summary: 'Enterprise token refresh',
    successDescription: 'Token and respective time to live',
  })
  .input(v.partial(v.object({ token: TokenBodySchema })))
  .output(v.partial(v.object({ token: TokenSchema, ttl: TtlSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnterpriseAuthRevoke = os
  .route({
    method: 'POST',
    path: '/enterprise/auth/revoke/',
    tags: ['Login'],
    summary: 'Enterprise token revokation',
    successDescription: 'Token and respective time to live',
  })
  .input(v.partial(v.object({ token: TokenBodySchema })))
  .output(v.partial(v.object({ token: TokenSchema, ttl: TtlSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnterpriseAuthVerify = os
  .route({
    method: 'POST',
    path: '/enterprise/auth/verify/',
    tags: ['Login'],
    summary: 'Enterprise token verification',
    description: 'Check for the validity of a user token.\n',
    successDescription: 'Token and respective time to live',
  })
  .input(v.partial(v.object({ token: TokenBodySchema })))
  .output(v.partial(v.object({ token: TokenSchema, ttl: TtlSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
