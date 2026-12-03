import { os } from '@orpc/server'
import * as z from 'zod'
import { AuthSchema } from '../components'

export const postAuthInfo = os
  .route({
    method: 'POST',
    path: '/auth.info',
    tags: ['Auth'],
    summary: 'Retrieve auth',
    description: 'Retrieve authentication details for the current API key',
  })
  .output(z.object({ data: AuthSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
