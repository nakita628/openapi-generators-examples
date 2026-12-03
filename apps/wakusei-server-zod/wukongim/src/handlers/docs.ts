import { os } from '@orpc/server'
import * as z from 'zod'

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
  .output(z.object({}))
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
    z.object({
      status: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
      service: z
        .string()
        .meta({ examples: ['docs'] })
        .exactOptional(),
      description: z
        .string()
        .meta({ examples: ['WuKongIM API Documentation Service'] })
        .exactOptional(),
      endpoints: z
        .object({
          swagger_ui: z
            .string()
            .meta({ examples: ['/docs'] })
            .exactOptional(),
          openapi_spec: z
            .string()
            .meta({ examples: ['/docs/openapi.json'] })
            .exactOptional(),
          health_check: z
            .string()
            .meta({ examples: ['/docs/health'] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
