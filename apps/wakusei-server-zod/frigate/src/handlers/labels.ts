import { os } from '@orpc/server'
import * as z from 'zod'

export const getLabels = os
  .route({
    method: 'GET',
    path: '/labels',
    tags: ['App'],
    summary: 'Get Labels',
    description: '**Access:** Any authenticated user.',
    successDescription: 'Successful Response',
  })
  .input(z.object({ camera: z.string().default('').exactOptional() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
