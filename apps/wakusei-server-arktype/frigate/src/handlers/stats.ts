import { os } from '@orpc/server'
import { type } from 'arktype'

export const getStats = os
  .route({
    method: 'GET',
    path: '/stats',
    tags: ['App'],
    summary: 'Stats',
    description: '**Access:** Any authenticated user.',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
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
  .input(type({ 'keys?': type('string') }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
