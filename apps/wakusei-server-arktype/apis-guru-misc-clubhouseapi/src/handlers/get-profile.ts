import { os } from '@orpc/server'
import { type } from 'arktype'

export const postGetProfile = os
  .route({
    method: 'POST',
    path: '/get_profile',
    summary: 'looks up user profile by ID.',
    successDescription: 'returns user profile info',
  })
  .input(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
