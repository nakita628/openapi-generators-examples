import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeSavingsPlansOfferingRatesResponseSchema,
  SavingsPlanOfferingRateFilterElementSchema,
  SavingsPlanPaymentOptionSchema,
  SavingsPlanProductTypeSchema,
  SavingsPlanRateOperationSchema,
  SavingsPlanRateServiceCodeSchema,
  SavingsPlanRateUsageTypeSchema,
  SavingsPlanTypeSchema,
  UUIDSchema,
} from '../components'

export const postDescribeSavingsPlansOfferingRates = os
  .route({
    method: 'POST',
    path: '/DescribeSavingsPlansOfferingRates',
    description: 'Describes the specified Savings Plans offering rates.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      savingsPlanOfferingIds: z
        .array(UUIDSchema)
        .meta({ description: 'The IDs of the offerings.' })
        .exactOptional(),
      savingsPlanPaymentOptions: z
        .array(SavingsPlanPaymentOptionSchema)
        .meta({ description: 'The payment options.' })
        .exactOptional(),
      savingsPlanTypes: z
        .array(SavingsPlanTypeSchema)
        .meta({ description: 'The plan types.' })
        .exactOptional(),
      products: z
        .array(SavingsPlanProductTypeSchema)
        .meta({ description: 'The AWS products.' })
        .exactOptional(),
      serviceCodes: z
        .array(SavingsPlanRateServiceCodeSchema)
        .meta({ description: 'The services.' })
        .exactOptional(),
      usageTypes: z
        .array(SavingsPlanRateUsageTypeSchema)
        .meta({ description: 'The usage details of the line item in the billing report.' })
        .exactOptional(),
      operations: z
        .array(SavingsPlanRateOperationSchema)
        .meta({
          description: 'The specific AWS operation for the line item in the billing report.',
        })
        .exactOptional(),
      filters: z
        .array(SavingsPlanOfferingRateFilterElementSchema)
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
        .min(0)
        .max(1000)
        .meta({
          description:
            'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        })
        .exactOptional(),
    }),
  )
  .output(DescribeSavingsPlansOfferingRatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
