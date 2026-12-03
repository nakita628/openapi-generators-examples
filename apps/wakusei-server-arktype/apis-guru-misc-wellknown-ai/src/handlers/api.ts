import { os } from '@orpc/server'

export const getApiPlugins = os
  .route({
    method: 'GET',
    path: '/api/plugins',
    description:
      'Returns a list of Wellknown ai-plugins json objects from the Wellknown ai-plugins registry.',
    successDescription: 'A list of Wellknown ai-plugins json objects.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
