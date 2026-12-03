import { os } from '@orpc/server'
import * as z from 'zod'

export const getNvinfo = os
  .route({
    method: 'GET',
    path: '/nvinfo',
    tags: ['App'],
    summary: 'Nvinfo',
    description: '**Access:** Any authenticated user.',
    successDescription: 'Successful Response',
  })
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
