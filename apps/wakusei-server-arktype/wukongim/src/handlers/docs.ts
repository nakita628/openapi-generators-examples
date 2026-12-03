import { os } from '@orpc/server'
import { type } from 'arktype'

export const getDocs = os
  .route({
    method: 'GET',
    path: '/docs',
    tags: ['Documentation'],
    summary: 'API Documentation',
    description: 'Swagger UI interface for API documentation (available in development mode only)',
    successDescription: 'Swagger UI HTML page',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocsOpenapiJson = os
  .route({
    method: 'GET',
    path: '/docs/openapi.json',
    tags: ['Documentation'],
    summary: 'OpenAPI Specification',
    description: 'Get the OpenAPI 3.0 specification file',
    successDescription: 'OpenAPI specification',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocsHealth = os
  .route({
    method: 'GET',
    path: '/docs/health',
    tags: ['Documentation'],
    summary: 'Documentation Service Health',
    description: 'Health check for the documentation service',
    successDescription: 'Documentation service status',
  })
  .output(
    type({
      'status?': 'string',
      'service?': 'string',
      'description?': 'string',
      'endpoints?': type({
        'swagger_ui?': 'string',
        'openapi_spec?': 'string',
        'health_check?': 'string',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
