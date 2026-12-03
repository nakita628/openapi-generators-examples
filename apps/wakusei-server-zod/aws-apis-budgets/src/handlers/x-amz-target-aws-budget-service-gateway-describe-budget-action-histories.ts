import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AccountIdSchema,
  ActionIdSchema,
  BudgetNameSchema,
  DescribeBudgetActionHistoriesResponseSchema,
  TimePeriodSchema,
} from '../components'

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionHistories = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionHistories',
    description: ' Describes a budget action history detail. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      AccountId: AccountIdSchema,
      BudgetName: BudgetNameSchema,
      ActionId: z.intersection(
        ActionIdSchema,
        z
          .any()
          .meta({
            description:
              ' A system-generated universally unique identifier (UUID) for the action. ',
          }),
      ),
      TimePeriod: TimePeriodSchema.exactOptional(),
    }),
  )
  .output(DescribeBudgetActionHistoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
