import { os } from '@orpc/server'
import { type } from 'arktype'
import { ApiResponseListPublishedWrittenQuestionSchema } from '../components'

export const getEarlyDayMotionId = os
  .route({
    method: 'GET',
    path: '/EarlyDayMotion/{id}',
    tags: ['Early Day Motions'],
    summary: 'Returns a single Early Day Motion by ID',
    description: 'Get a single Early Day Motion which has the ID specified.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(ApiResponseListPublishedWrittenQuestionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
