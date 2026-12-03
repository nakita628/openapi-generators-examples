import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOpenapi = os
  .route({
    method: 'GET',
    path: '/openapi',
    description: 'Retrieves the OpenAPI v3 specification in JSON format.',
    successDescription: 'OpenAPI v3 specification in JSON format retrieved successfully.',
  })
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpenapiV3 = os
  .route({
    method: 'GET',
    path: '/openapi/v3',
    description: 'Retrieves the OpenAPI v3 specification in JSON format.',
    successDescription: 'OpenAPI v3 specification in JSON format retrieved successfully.',
  })
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
