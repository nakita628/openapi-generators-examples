import { os } from '@orpc/server'

export const getProvider = os
  .route({
    method: 'GET',
    path: '/provider',
    tags: ['ProvidersAPI'],
    summary: 'Handle GET request to provider UI',
    description: 'Servers providers UI',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
