import { os } from '@orpc/server'
import * as v from 'valibot'

export const getStats = os
  .route({
    method: 'GET',
    path: '/stats',
    tags: ['App'],
    summary: 'Stats',
    description: '**Access:** Any authenticated user.',
    successDescription: 'Successful Response',
  })
  .output(v.any())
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
  .input(v.object({ keys: v.optional(v.string()) }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
