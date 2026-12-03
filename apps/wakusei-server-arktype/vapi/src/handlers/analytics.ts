import { os } from '@orpc/server'
import { type } from 'arktype'
import { AnalyticsQueryDTOSchema, AnalyticsQueryResultSchema } from '../components'

export const postAnalytics = os
  .route({
    method: 'POST',
    path: '/analytics',
    tags: ['Analytics'],
    summary: 'Create Analytics Queries',
  })
  .input(AnalyticsQueryDTOSchema)
  .output(type(AnalyticsQueryResultSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
