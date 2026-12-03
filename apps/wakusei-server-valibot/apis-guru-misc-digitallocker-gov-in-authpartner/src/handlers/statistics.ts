import { os } from '@orpc/server'
import { GetStatisticsResponseSchema } from '../components'

export const postStatistics1Counts = os
  .route({
    method: 'POST',
    path: '/statistics/1/counts',
    tags: ['DigiLocker Meta APIs'],
    summary: 'Get Statistics',
    description:
      'Returns DigiLocker statistics such as the count of users, authentic documents, issuers and requesters as on a specific date.',
    successDescription: 'successful operation',
  })
  .output(GetStatisticsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
