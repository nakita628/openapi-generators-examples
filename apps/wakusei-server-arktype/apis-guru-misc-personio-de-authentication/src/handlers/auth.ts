import { os } from '@orpc/server'
import { type } from 'arktype'
import { AuthenticationTokenResponseSchema } from '../components'

export const postAuth = os
  .route({ method: 'POST', path: '/auth', description: 'Request Authentication Token' })
  .input(type({ client_id: type('string'), client_secret: type('string') }))
  .output(AuthenticationTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
