import { os } from '@orpc/server'
import * as z from 'zod'

export const postRestart = os
  .route({
    method: 'POST',
    path: '/restart',
    tags: ['App'],
    summary: 'Restart',
    description: '**Access:** Admin role required.',
    successDescription: 'Successful Response',
  })
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
