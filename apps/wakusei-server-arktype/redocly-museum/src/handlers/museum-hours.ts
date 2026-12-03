import { os } from '@orpc/server'
import { type } from 'arktype'
import { MuseumHoursSchema } from '../components'

export const getMuseumHours = os
  .route({
    method: 'GET',
    path: '/museum-hours',
    tags: ['Operations'],
    summary: 'Get museum hours',
    description: 'Get upcoming museum operating hours.',
    successDescription: 'Success.',
  })
  .input(
    type({
      'startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 30'),
    }),
  )
  .output(MuseumHoursSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
