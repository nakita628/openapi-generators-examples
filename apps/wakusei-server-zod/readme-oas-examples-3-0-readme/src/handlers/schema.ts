import { os } from '@orpc/server'
import * as z from 'zod'

export const getSchema = os
  .route({
    method: 'GET',
    path: '/schema',
    tags: ['API Specification'],
    summary: 'Get our OpenAPI Definition',
    description: 'Returns a copy of our OpenAPI Definition.',
    successDescription: 'OpenAPI Definition data',
  })
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
