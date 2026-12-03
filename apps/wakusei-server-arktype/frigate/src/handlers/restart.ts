import { os } from '@orpc/server'
import { type } from 'arktype'

export const postRestart = os
  .route({
    method: 'POST',
    path: '/restart',
    tags: ['App'],
    summary: 'Restart',
    description: '**Access:** Admin role required.',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
