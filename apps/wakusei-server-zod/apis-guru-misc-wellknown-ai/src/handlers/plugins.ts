import { os } from '@orpc/server'

export const getPlugins = os
  .route({
    method: 'GET',
    path: '/plugins',
    tags: ['Plugins'],
    summary: 'List all the Wellknown AI Plugins.',
    description: 'List all the Wellknown AI Plugins. Returns ai-plugin.json objects in an array',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
