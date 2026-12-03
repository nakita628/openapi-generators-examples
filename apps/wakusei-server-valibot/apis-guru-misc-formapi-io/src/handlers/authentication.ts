import { os } from '@orpc/server'
import * as v from 'valibot'

export const getAuthentication = os
  .route({
    method: 'GET',
    path: '/authentication',
    tags: ['PDF'],
    summary: 'Test Authentication',
    successDescription: 'authentication succeeded',
  })
  .output(v.object({ status: v.literal('success') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
