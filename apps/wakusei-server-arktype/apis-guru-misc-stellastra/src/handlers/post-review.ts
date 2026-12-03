import { os } from '@orpc/server'
import { type } from 'arktype'

export const postPostReview = os
  .route({
    method: 'POST',
    path: '/post-review',
    summary: "Posts the user's review to Stellastra",
    successDescription:
      'A response code of 200 means the request was succesful, and the user has been sent an email confirming their review.',
  })
  .input(
    type({
      user_email: type('string').describe(
        "User's email must exist and must not use a professional domain (I.E., not from a free service).",
      ),
      'user_name?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      rating: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2 | 3 | 4 | 5'),
    }),
  )
  .output(type({ 'data?': 'string' }).describe(''))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
