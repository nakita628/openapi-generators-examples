import { os } from '@orpc/server'
import * as z from 'zod'

export const getVainfo = os
  .route({
    method: 'GET',
    path: '/vainfo',
    tags: ['App'],
    summary: 'Vainfo',
    description: '**Access:** Any authenticated user.',
    successDescription: 'Successful Response',
  })
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
