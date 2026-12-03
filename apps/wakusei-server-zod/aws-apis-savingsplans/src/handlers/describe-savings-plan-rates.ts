import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeSavingsPlanRatesResponseSchema, SavingsPlanRateFilterSchema } from '../components'

export const postDescribeSavingsPlanRates = os
  .route({
    method: 'POST',
    path: '/DescribeSavingsPlanRates',
    description: 'Describes the specified Savings Plans rates.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      savingsPlanId: z.string().meta({ description: 'The ID of the Savings Plan.' }),
      filters: z
        .array(SavingsPlanRateFilterSchema)
        .meta({ description: 'The filters.' })
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/^[A-Za-z0-9\/=\+]+$/)
        .max(1024)
        .meta({ description: 'The token for the next page of results.' })
        .exactOptional(),
      maxResults: z
        .int()
        .min(1)
        .max(1000)
        .meta({
          description:
            'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        })
        .exactOptional(),
    }),
  )
  .output(DescribeSavingsPlanRatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
