import { os } from '@orpc/server'
import * as v from 'valibot'
import { AuthSchema } from '../components'

export const postAuthInfo = os
  .route({
    method: 'POST',
    path: '/auth.info',
    tags: ['Auth'],
    summary: 'Retrieve auth',
    description: 'Retrieve authentication details for the current API key',
  })
  .output(v.partial(v.object({ data: AuthSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
