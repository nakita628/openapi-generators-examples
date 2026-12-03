import { os } from '@orpc/server'
import { type } from 'arktype'

export const getNvinfo = os
  .route({
    method: 'GET',
    path: '/nvinfo',
    tags: ['App'],
    summary: 'Nvinfo',
    description: '**Access:** Any authenticated user.',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
