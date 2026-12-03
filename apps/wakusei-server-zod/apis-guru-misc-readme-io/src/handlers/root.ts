import { os } from '@orpc/server'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['Projects'],
    summary: 'Get metadata about the current project',
    description: 'Returns project data for API key',
    successDescription: 'Project data',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
