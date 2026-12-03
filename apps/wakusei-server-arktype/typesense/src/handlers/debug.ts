import { os } from '@orpc/server'
import { type } from 'arktype'

export const getDebug = os
  .route({
    method: 'GET',
    path: '/debug',
    tags: ['debug'],
    summary: 'Print debugging information',
    description: 'Print debugging information',
    successDescription: 'Debugging information',
  })
  .output(type({ 'version?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
