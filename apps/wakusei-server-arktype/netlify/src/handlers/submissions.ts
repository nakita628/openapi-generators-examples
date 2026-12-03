import { os } from '@orpc/server'
import { type } from 'arktype'
import { SubmissionSchema } from '../components'

export const getSubmissionsSubmissionId = os
  .route({
    method: 'GET',
    path: '/submissions/{submission_id}',
    tags: ['submission'],
    summary: 'Get a form submission',
  })
  .input(
    type({
      submission_id: type('string'),
      'query?': type('string'),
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

export const deleteSubmissionsSubmissionId = os
  .route({
    method: 'DELETE',
    path: '/submissions/{submission_id}',
    tags: ['submission'],
    summary: 'Delete a form submission',
    successStatus: 204,
    successDescription: 'Deleted',
  })
  .input(type({ submission_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
