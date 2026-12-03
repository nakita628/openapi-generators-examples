import { os } from '@orpc/server'
import { type } from 'arktype'
import { CountrySchema, InboundNumbersSchema } from '../components'

export const getAccountNumbers = os
  .route({
    method: 'GET',
    path: '/account/numbers',
    summary: 'List the numbers you own',
    description: 'Retrieve all the inbound numbers associated with your Vonage account.',
  })
  .input(
    type({
      'application_id?': type('string'),
      'has_application?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'country?': CountrySchema,
      'pattern?': type('string'),
      'search_pattern?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(InboundNumbersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
