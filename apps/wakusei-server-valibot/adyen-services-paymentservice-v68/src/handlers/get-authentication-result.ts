import { os } from '@orpc/server'
import {
  AuthenticationResultRequestSchema,
  AuthenticationResultResponseSchema,
} from '../components'

export const postGetAuthenticationResult = os
  .route({
    method: 'POST',
    path: '/getAuthenticationResult',
    tags: ['Payments'],
    summary: 'Get the 3DS authentication result',
    description: 'Return the authentication result after doing a 3D Secure authentication only.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(AuthenticationResultRequestSchema)
  .output(AuthenticationResultResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
