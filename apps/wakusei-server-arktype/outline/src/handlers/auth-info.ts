import { os } from '@orpc/server'
import { type } from 'arktype'
import { AuthSchema } from '../components'

export const postAuthInfo = os
  .route({
    method: 'POST',
    path: '/auth.info',
    tags: ['Auth'],
    summary: 'Retrieve auth',
    description: 'Retrieve authentication details for the current API key',
  })
  .output(type({ 'data?': AuthSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
