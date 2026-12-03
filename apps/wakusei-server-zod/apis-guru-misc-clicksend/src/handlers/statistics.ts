import { os } from '@orpc/server'

export const getStatisticsSms = os
  .route({
    method: 'GET',
    path: '/statistics/sms',
    tags: ['Statistics'],
    summary: 'Get SMS Statistics',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatisticsVoice = os
  .route({
    method: 'GET',
    path: '/statistics/voice',
    tags: ['Statistics'],
    summary: 'Get Voice Statistics',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
