import { os } from '@orpc/server'
import * as v from 'valibot'

export const getVainfo = os
  .route({
    method: 'GET',
    path: '/vainfo',
    tags: ['App'],
    summary: 'Vainfo',
    description: '**Access:** Any authenticated user.',
    successDescription: 'Successful Response',
  })
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
