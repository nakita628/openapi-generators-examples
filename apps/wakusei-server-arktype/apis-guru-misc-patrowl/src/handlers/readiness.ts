import { os } from '@orpc/server'

export const getReadiness = os
  .route({
    method: 'GET',
    path: '/readiness',
    tags: ['patrowl-engine'],
    summary: 'Readiness page',
    description: 'Return liveness page',
    successDescription: 'successful operation',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
