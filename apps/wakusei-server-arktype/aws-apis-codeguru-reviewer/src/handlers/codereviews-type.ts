import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  JobStateSchema,
  ListCodeReviewsResponseSchema,
  NameSchema,
  ProviderTypeSchema,
} from '../components'

export const getCodereviewsType = os
  .route({
    method: 'GET',
    path: '/codereviews#Type',
    description: 'Lists all the code reviews that the customer has created in the past 90 days.',
    successDescription: 'Success',
  })
  .input(
    type({
      'ProviderTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ProviderTypeSchema).array()).and(type('1 <= unknown[] <= 3')),
      ),
      'States?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(JobStateSchema).array()).and(type('1 <= unknown[] <= 3')),
      ),
      'RepositoryNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(NameSchema).array()).and(type('1 <= unknown[] <= 100')),
      ),
      Type: type("'PullRequest' | 'RepositoryAnalysis'"),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    }),
  )
  .output(ListCodeReviewsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
