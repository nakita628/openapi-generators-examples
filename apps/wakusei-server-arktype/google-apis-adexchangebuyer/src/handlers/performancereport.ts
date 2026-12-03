import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      accountId: type('string'),
      endDateTime: type('string'),
      startDateTime: type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'pageToken?': type('string'),
    }),
  )
  .output(PerformanceReportListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
