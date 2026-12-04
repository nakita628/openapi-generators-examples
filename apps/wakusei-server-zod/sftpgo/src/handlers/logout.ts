import { os } from '@orpc/server'
import { ApiResponseSchema } from '../components'

export const getLogout = os
  .route({
    method: 'GET',
    path: '/logout',
    tags: ['token'],
    summary: 'Invalidate an admin access token',
    description: 'Allows to invalidate an admin token before its expiration',
    successDescription: 'successful operation',
  })
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
