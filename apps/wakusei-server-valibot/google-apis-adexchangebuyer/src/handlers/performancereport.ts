import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      accountId: v.string(),
      endDateTime: v.string(),
      startDateTime: v.string(),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(PerformanceReportListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
