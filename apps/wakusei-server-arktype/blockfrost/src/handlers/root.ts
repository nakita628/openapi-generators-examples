import { os } from '@orpc/server'
import { type } from 'arktype'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['Health'],
    summary: 'Root endpoint',
    description: 'Root endpoint has no other function than to point end users to documentation.\n',
    successDescription: 'Information pointing to the documentation.',
  })
  .output(type({ url: 'string', version: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
