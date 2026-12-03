import { os } from '@orpc/server'
import { type } from 'arktype'
import { SchedulesSchema } from '../components'

export const getSchedules = os
  .route({
    method: 'GET',
    path: '/schedules',
    tags: ['schedules'],
    successDescription: 'Returns weekly schedule',
  })
  .input(
    type({
      'filter?': type(
        "'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday' | 'unknown' | 'other'",
      ),
      'kids?': type("'true' | 'false'"),
      'sfw?': type("'true' | 'false'"),
      'unapproved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(SchedulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
