import { os } from '@orpc/server'

export const getOpenapiYaml = os
  .route({
    method: 'GET',
    path: '/openapi.yaml',
    tags: ['settings'],
    summary: 'get openapi yaml spec',
    successDescription: 'openapi yaml file content',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
