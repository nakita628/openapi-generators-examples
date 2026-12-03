import { os } from '@orpc/server'
import * as v from 'valibot'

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
  .output(v.object({}))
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
    v.partial(
      v.object({
        status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        service: v.pipe(v.string(), v.metadata({ examples: ['docs'] })),
        description: v.pipe(
          v.string(),
          v.metadata({ examples: ['WuKongIM API Documentation Service'] }),
        ),
        endpoints: v.partial(
          v.object({
            swagger_ui: v.pipe(v.string(), v.metadata({ examples: ['/docs'] })),
            openapi_spec: v.pipe(v.string(), v.metadata({ examples: ['/docs/openapi.json'] })),
            health_check: v.pipe(v.string(), v.metadata({ examples: ['/docs/health'] })),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
