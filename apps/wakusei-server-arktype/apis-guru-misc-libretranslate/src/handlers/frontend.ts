import { os } from '@orpc/server'

export const getFrontendSettings = os
  .route({
    method: 'GET',
    path: '/frontend/settings',
    tags: ['frontend'],
    summary: 'Retrieve frontend specific settings',
    successDescription: 'frontend settings',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
