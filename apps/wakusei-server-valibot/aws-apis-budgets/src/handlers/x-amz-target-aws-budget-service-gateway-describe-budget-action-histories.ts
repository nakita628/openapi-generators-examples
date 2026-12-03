import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      AccountId: AccountIdSchema,
      BudgetName: BudgetNameSchema,
      ActionId: v.intersect([
        ActionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A system-generated universally unique identifier (UUID) for the action. ',
          ),
        ),
      ]),
      TimePeriod: v.optional(TimePeriodSchema),
    }),
  )
  .output(DescribeBudgetActionHistoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
