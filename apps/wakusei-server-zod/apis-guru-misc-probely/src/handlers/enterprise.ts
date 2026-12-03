import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnterpriseAuthRefresh = os
  .route({
    method: 'POST',
    path: '/enterprise/auth/refresh/',
    tags: ['Login'],
    summary: 'Enterprise token refresh',
    successDescription: 'Token and respective time to live',
  })
  .input(z.object({ token: TokenBodySchema.exactOptional() }))
  .output(z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnterpriseAuthRevoke = os
  .route({
    method: 'POST',
    path: '/enterprise/auth/revoke/',
    tags: ['Login'],
    summary: 'Enterprise token revokation',
    successDescription: 'Token and respective time to live',
  })
  .input(z.object({ token: TokenBodySchema.exactOptional() }))
  .output(z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() }))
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
  .input(z.object({ token: TokenBodySchema.exactOptional() }))
  .output(z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
