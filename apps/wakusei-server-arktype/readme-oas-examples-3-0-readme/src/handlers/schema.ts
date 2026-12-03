import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSchema = os
  .route({
    method: 'GET',
    path: '/schema',
    tags: ['API Specification'],
    summary: 'Get our OpenAPI Definition',
    description: 'Returns a copy of our OpenAPI Definition.',
    successDescription: 'OpenAPI Definition data',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
