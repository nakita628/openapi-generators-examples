import { os } from '@orpc/server'
import * as v from 'valibot'

export const getNvinfo = os
  .route({
    method: 'GET',
    path: '/nvinfo',
    tags: ['App'],
    summary: 'Nvinfo',
    description: '**Access:** Any authenticated user.',
    successDescription: 'Successful Response',
  })
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
