import { os } from '@orpc/server'
import * as z from 'zod'

export const getStats = os
  .route({
    method: 'GET',
    path: '/stats',
    tags: ['App'],
    summary: 'Stats',
    description: '**Access:** Any authenticated user.',
    successDescription: 'Successful Response',
  })
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsHistory = os
  .route({
    method: 'GET',
    path: '/stats/history',
    tags: ['App'],
    summary: 'Stats History',
    description: '**Access:** Admin role required.',
    successDescription: 'Successful Response',
  })
  .input(z.object({ keys: z.string().exactOptional() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
