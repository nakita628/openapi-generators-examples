import { os } from '@orpc/server'
import * as z from 'zod'
import { AuthenticationTokenResponseSchema } from '../components'

export const postAuth = os
  .route({ method: 'POST', path: '/auth', description: 'Request Authentication Token' })
  .input(z.object({ client_id: z.string(), client_secret: z.string() }))
  .output(AuthenticationTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
