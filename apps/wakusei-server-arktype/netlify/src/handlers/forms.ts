import { os } from '@orpc/server'
import { type } from 'arktype'
import { SubmissionSchema } from '../components'

export const getFormsFormIdSubmissions = os
  .route({
    method: 'GET',
    path: '/forms/{form_id}/submissions',
    tags: ['submission'],
    summary: "List a form's submissions",
  })
  .input(
    type({
      form_id: type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(SubmissionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
