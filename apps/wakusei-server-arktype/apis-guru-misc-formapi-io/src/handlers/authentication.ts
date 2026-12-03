import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAuthentication = os
  .route({
    method: 'GET',
    path: '/authentication',
    tags: ['PDF'],
    summary: 'Test Authentication',
    successDescription: 'authentication succeeded',
  })
  .output(type({ status: "'success'" }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
