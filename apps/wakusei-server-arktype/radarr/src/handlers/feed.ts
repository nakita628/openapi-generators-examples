import { os } from '@orpc/server'
import { type } from 'arktype'
import { CalendarReleaseTypeSchema } from '../components'

export const getFeedV3CalendarRadarrIcs = os
  .route({
    method: 'GET',
    path: '/feed/v3/calendar/radarr.ics',
    tags: ['CalendarFeed'],
    successStatus: 204,
  })
  .input(
    type({
      'pastDays?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'futureDays?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'tags?': type('string'),
      'unmonitored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'releaseTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(CalendarReleaseTypeSchema).array(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
