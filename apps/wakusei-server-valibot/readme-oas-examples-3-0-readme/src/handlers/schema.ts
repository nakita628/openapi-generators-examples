import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSchema = os
  .route({
    method: 'GET',
    path: '/schema',
    tags: ['API Specification'],
    summary: 'Get our OpenAPI Definition',
    description: 'Returns a copy of our OpenAPI Definition.',
    successDescription: 'OpenAPI Definition data',
  })
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
