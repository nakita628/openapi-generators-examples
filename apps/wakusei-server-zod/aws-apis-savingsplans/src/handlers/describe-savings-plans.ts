import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      savingsPlanArns: z
        .array(SavingsPlanArnSchema)
        .max(100)
        .meta({ description: 'The Amazon Resource Names (ARN) of the Savings Plans.' })
        .exactOptional(),
      savingsPlanIds: z
        .array(SavingsPlanIdSchema)
        .meta({ description: 'The IDs of the Savings Plans.' })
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
      states: z.array(SavingsPlanStateSchema).meta({ description: 'The states.' }).exactOptional(),
      filters: z
        .array(SavingsPlanFilterSchema)
        .meta({ description: 'The filters.' })
        .exactOptional(),
    }),
  )
  .output(DescribeSavingsPlansResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
