import { os } from '@orpc/server'
import { type } from 'arktype'
import { DagWarningCollectionSchema } from '../components'

export const getDagWarnings = os
  .route({
    method: 'GET',
    path: '/dagWarnings',
    tags: ['DagWarning'],
    summary: 'List dag warnings',
    successDescription: 'Success.',
  })
  .input(
    type({
      'dag_id?': type('string'),
      'warning_type?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': type('string'),
    }),
  )
  .output(DagWarningCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
