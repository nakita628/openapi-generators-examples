import { os } from '@orpc/server'
import { type } from 'arktype'

export const getRecordsField = os
  .route({
    method: 'GET',
    path: '/records/{field}',
    tags: ['records'],
    summary: 'GET /records/{field}',
    description: 'Get top performances in a stat',
    successDescription: 'Success',
  })
  .input(type({ field: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
