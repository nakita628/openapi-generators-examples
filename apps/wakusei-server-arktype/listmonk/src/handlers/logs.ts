import { os } from '@orpc/server'
import { type } from 'arktype'

export const getLogs = os
  .route({
    method: 'GET',
    path: '/logs',
    tags: ['Logs'],
    description: 'returns the log entries stored in the log buffer',
    successDescription: 'stored log entries',
  })
  .output(type({ 'data?': 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
