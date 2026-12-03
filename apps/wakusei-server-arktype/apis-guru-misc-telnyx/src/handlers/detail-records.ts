import { os } from '@orpc/server'
import { type } from 'arktype'
import { DetailRecordsSearchResponseSchema } from '../components'

export const getDetailRecords = os
  .route({
    method: 'GET',
    path: '/detail_records',
    tags: ['Detail Records'],
    summary: 'Search detail records',
    description: 'Search for any detail record across the Telnyx Platform',
    successDescription: 'Successful',
  })
  .input(
    type({
      'filter[record_type]': type('string'),
      'filter[date_range]?': type('string'),
      'filter?': type('unknown'),
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
        ),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(DetailRecordsSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
