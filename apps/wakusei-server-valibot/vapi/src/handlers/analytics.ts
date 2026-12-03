import { os } from '@orpc/server'
import * as v from 'valibot'
import { AnalyticsQueryDTOSchema, AnalyticsQueryResultSchema } from '../components'

export const postAnalytics = os
  .route({
    method: 'POST',
    path: '/analytics',
    tags: ['Analytics'],
    summary: 'Create Analytics Queries',
  })
  .input(AnalyticsQueryDTOSchema)
  .output(v.array(AnalyticsQueryResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
