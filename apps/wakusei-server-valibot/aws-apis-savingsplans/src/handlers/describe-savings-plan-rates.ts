import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeSavingsPlanRatesResponseSchema, SavingsPlanRateFilterSchema } from '../components'

export const postDescribeSavingsPlanRates = os
  .route({
    method: 'POST',
    path: '/DescribeSavingsPlanRates',
    description: 'Describes the specified Savings Plans rates.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      savingsPlanId: v.pipe(v.string(), v.description('The ID of the Savings Plan.')),
      filters: v.optional(
        v.pipe(v.array(SavingsPlanRateFilterSchema), v.description('The filters.')),
      ),
      nextToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9\/=\+]+$/), v.maxCodePoints(1024)),
          v.description('The token for the next page of results.'),
        ),
      ),
      maxResults: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          v.description(
            'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
          ),
        ),
      ),
    }),
  )
  .output(DescribeSavingsPlanRatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
