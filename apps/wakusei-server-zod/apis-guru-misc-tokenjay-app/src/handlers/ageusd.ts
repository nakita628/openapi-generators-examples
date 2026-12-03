import { os } from '@orpc/server'

export const getAgeusdInfo = os
  .route({
    method: 'GET',
    path: '/ageusd/info',
    tags: ['ageUsd'],
    summary: 'Returns state of AgeUSD at this moment',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
