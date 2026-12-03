import { os } from '@orpc/server'
import * as z from 'zod'
import { AnalyticsQueryDTOSchema, AnalyticsQueryResultSchema } from '../components'

export const postAnalytics = os
  .route({
    method: 'POST',
    path: '/analytics',
    tags: ['Analytics'],
    summary: 'Create Analytics Queries',
  })
  .input(AnalyticsQueryDTOSchema)
  .output(z.array(AnalyticsQueryResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
