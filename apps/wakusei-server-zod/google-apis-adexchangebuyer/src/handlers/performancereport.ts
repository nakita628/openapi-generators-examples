import { os } from '@orpc/server'
import * as z from 'zod'
import { PerformanceReportListSchema } from '../components'

export const getPerformancereport = os
  .route({
    method: 'GET',
    path: '/performancereport',
    tags: ['performanceReport'],
    description: "Retrieves the authenticated user's list of performance metrics.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      accountId: z.string(),
      endDateTime: z.string(),
      startDateTime: z.string(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(PerformanceReportListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
