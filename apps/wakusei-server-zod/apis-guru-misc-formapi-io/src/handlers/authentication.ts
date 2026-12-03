import { os } from '@orpc/server'
import * as z from 'zod'

export const getAuthentication = os
  .route({
    method: 'GET',
    path: '/authentication',
    tags: ['PDF'],
    summary: 'Test Authentication',
    successDescription: 'authentication succeeded',
  })
  .output(z.object({ status: z.literal('success') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
