import { os } from '@orpc/server'

export const getLiveness = os
  .route({
    method: 'GET',
    path: '/liveness',
    tags: ['patrowl-engine'],
    summary: 'Liveness page',
    description: 'Return liveness page',
    successDescription: 'successful operation',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
