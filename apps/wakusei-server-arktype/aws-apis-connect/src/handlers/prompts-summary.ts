import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListPromptsResponseSchema } from '../components'

export const getPromptsSummaryInstanceId = os
  .route({
    method: 'GET',
    path: '/prompts-summary/{InstanceId}',
    description:
      'Provides information about the prompts for the specified Amazon Connect instance.',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListPromptsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
