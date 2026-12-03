import { os } from '@orpc/server'

export const getSwagger = os
  .route({
    method: 'GET',
    path: '/swagger',
    tags: ['Static'],
    summary: 'OpenAPI YAML representation of our API',
    description: 'Get Swagger YAML',
    successDescription: 'Swagger YAML',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
