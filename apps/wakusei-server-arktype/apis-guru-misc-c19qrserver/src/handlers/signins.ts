import { os } from '@orpc/server'
import { type } from 'arktype'
import { SigninSchema } from '../components'

export const getSignins = os
  .route({
    method: 'GET',
    path: '/signins',
    tags: ['Attendees signins'],
    summary: 'Get signin info',
    description: 'Returns a list of signin objects sorted by signin ID descending.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      'less_than?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'return_count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(type(SigninSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
