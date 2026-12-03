import { os } from '@orpc/server'
import * as v from 'valibot'

export const postRestart = os
  .route({
    method: 'POST',
    path: '/restart',
    tags: ['App'],
    summary: 'Restart',
    description: '**Access:** Admin role required.',
    successDescription: 'Successful Response',
  })
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
