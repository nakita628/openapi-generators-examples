import { os } from '@orpc/server'
import { type } from 'arktype'

export const getVainfo = os
  .route({
    method: 'GET',
    path: '/vainfo',
    tags: ['App'],
    summary: 'Vainfo',
    description: '**Access:** Any authenticated user.',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
