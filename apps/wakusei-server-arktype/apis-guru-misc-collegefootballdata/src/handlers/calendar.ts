import { os } from '@orpc/server'
import { type } from 'arktype'
import { WeekSchema } from '../components'

export const getCalendar = os
  .route({
    method: 'GET',
    path: '/calendar',
    tags: ['games'],
    summary: 'Season calendar',
    description: 'Get calendar of weeks by season',
    successDescription: 'successful operation',
  })
  .input(
    type({
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(WeekSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
