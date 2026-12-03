import { os } from '@orpc/server'
import { type } from 'arktype'

export const postAdminJwt = os
  .route({
    method: 'POST',
    path: '/admin/jwt',
    tags: ['Authentication'],
    summary: 'Generate a jwt manage token',
    description:
      'This endpoint generates a new jwt manage token. It requires an admin manage token to be used<br><br>',
  })
  .output(type({ jwt_token: 'unknown', payload: 'unknown' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
