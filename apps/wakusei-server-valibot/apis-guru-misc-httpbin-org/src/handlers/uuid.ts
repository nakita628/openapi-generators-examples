import { os } from '@orpc/server'

export const getUuid = os
  .route({
    method: 'GET',
    path: '/uuid',
    tags: ['Dynamic data'],
    summary: 'Return a UUID4.',
    successDescription: 'A UUID4.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
