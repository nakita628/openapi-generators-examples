import { os } from '@orpc/server'
import {
  UserAuthLoginOptionsRequestBodySchema,
  UserAuthLoginOptionsResponseSchema,
  UserAuthRequestBodySchema,
  UserAuthResponseSchema,
} from '../components'

export const postUserauth = os
  .route({
    method: 'POST',
    path: '/userauth',
    tags: ['Users'],
    summary: 'Authenticate user',
    description: '<p>Authenticate user and return token for following authorizations</p>',
    successDescription: 'Response',
  })
  .input(UserAuthRequestBodySchema)
  .output(UserAuthResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserauthLoginOptions = os
  .route({
    method: 'POST',
    path: '/userauth/login_options',
    tags: ['Users'],
    summary: 'Get available login options',
    description: '<p>Get available user login options</p>',
    successDescription: 'Response',
  })
  .input(UserAuthLoginOptionsRequestBodySchema)
  .output(UserAuthLoginOptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
