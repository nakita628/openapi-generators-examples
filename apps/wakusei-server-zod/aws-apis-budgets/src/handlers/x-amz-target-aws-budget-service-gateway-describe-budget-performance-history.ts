import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AccountIdSchema,
  BudgetNameSchema,
  DescribeBudgetPerformanceHistoryResponseSchema,
  TimePeriodSchema,
} from '../components'

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetPerformanceHistory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory',
    description:
      "Describes the history for <code>DAILY</code>, <code>MONTHLY</code>, and <code>QUARTERLY</code> budgets. Budget history isn't available for <code>ANNUAL</code> budgets.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      AccountId: AccountIdSchema,
      BudgetName: BudgetNameSchema,
      TimePeriod: z
        .intersection(
          TimePeriodSchema,
          z
            .any()
            .meta({
              description:
                'Retrieves how often the budget went into an <code>ALARM</code> state for the specified time period.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeBudgetPerformanceHistoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
