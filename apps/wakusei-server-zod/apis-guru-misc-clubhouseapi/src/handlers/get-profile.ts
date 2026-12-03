import { os } from '@orpc/server'
import * as z from 'zod'

export const postGetProfile = os
  .route({
    method: 'POST',
    path: '/get_profile',
    summary: 'looks up user profile by ID.',
    successDescription: 'returns user profile info',
  })
  .input(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
