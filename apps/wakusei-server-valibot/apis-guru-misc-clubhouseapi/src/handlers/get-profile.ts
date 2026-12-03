import { os } from '@orpc/server'
import * as v from 'valibot'

export const postGetProfile = os
  .route({
    method: 'POST',
    path: '/get_profile',
    summary: 'looks up user profile by ID.',
    successDescription: 'returns user profile info',
  })
  .input(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
