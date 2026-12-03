import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DescribeSavingsPlansResponseSchema,
  SavingsPlanArnSchema,
  SavingsPlanFilterSchema,
  SavingsPlanIdSchema,
  SavingsPlanStateSchema,
} from '../components'

export const postDescribeSavingsPlans = os
  .route({
    method: 'POST',
    path: '/DescribeSavingsPlans',
    description: 'Describes the specified Savings Plans.',
    successDescription: 'Success',
  })
  .input(
    type({
      'savingsPlanArns?': type(type(SavingsPlanArnSchema).array())
        .and(type('unknown[] <= 100'))
        .describe('The Amazon Resource Names (ARN) of the Savings Plans.'),
      'savingsPlanIds?': type(SavingsPlanIdSchema)
        .array()
        .describe('The IDs of the Savings Plans.'),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9\/=\+]+$/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The token for the next page of results.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
      ),
      'states?': type(SavingsPlanStateSchema).array().describe('The states.'),
      'filters?': type(SavingsPlanFilterSchema).array().describe('The filters.'),
    }),
  )
  .output(DescribeSavingsPlansResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
