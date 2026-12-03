import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeSavingsPlanRatesResponseSchema, SavingsPlanRateFilterSchema } from '../components'

export const postDescribeSavingsPlanRates = os
  .route({
    method: 'POST',
    path: '/DescribeSavingsPlanRates',
    description: 'Describes the specified Savings Plans rates.',
    successDescription: 'Success',
  })
  .input(
    type({
      savingsPlanId: type('string').describe('The ID of the Savings Plan.'),
      'filters?': type(SavingsPlanRateFilterSchema).array().describe('The filters.'),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9\/=\+]+$/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The token for the next page of results.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
      ),
    }),
  )
  .output(DescribeSavingsPlanRatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
