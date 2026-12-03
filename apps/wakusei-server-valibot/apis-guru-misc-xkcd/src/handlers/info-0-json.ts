import { os } from '@orpc/server'

export const getInfo0Json = os
  .route({
    method: 'GET',
    path: '/info.0.json',
    description: 'Fetch current comic and metadata.\n',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
