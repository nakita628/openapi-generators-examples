import { os } from '@orpc/server'
import { type } from 'arktype'
import { HistoryExportResultEntitySchema } from '../components'

export const getHistoryExportResults = os
  .route({
    method: 'GET',
    path: '/history_export_results',
    tags: ['history_export_results'],
    summary: 'List History Export Results',
    description: 'List History Export Results',
    successDescription: 'A list of HistoryExportResults objects.',
  })
  .input(
    type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      history_export_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(HistoryExportResultEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
