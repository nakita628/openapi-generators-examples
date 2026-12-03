import { os } from '@orpc/server'
import * as v from 'valibot'
import { AuthenticationTokenResponseSchema } from '../components'

export const postAuth = os
  .route({ method: 'POST', path: '/auth', description: 'Request Authentication Token' })
  .input(v.object({ client_id: v.string(), client_secret: v.string() }))
  .output(AuthenticationTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
