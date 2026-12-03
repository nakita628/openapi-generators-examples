import { os } from '@orpc/server'
import { type } from 'arktype'

export const getContributeJson = os
  .route({
    method: 'GET',
    path: '/contribute.json',
    tags: ['Utilities'],
    successDescription: 'Return open source contributing information.',
  })
  .output(type({ '[string]': 'unknown' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
