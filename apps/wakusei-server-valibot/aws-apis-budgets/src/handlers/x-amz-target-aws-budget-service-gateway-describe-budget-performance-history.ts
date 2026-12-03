import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      AccountId: AccountIdSchema,
      BudgetName: BudgetNameSchema,
      TimePeriod: v.optional(
        v.intersect([
          TimePeriodSchema,
          v.pipe(
            v.any(),
            v.description(
              'Retrieves how often the budget went into an <code>ALARM</code> state for the specified time period.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeBudgetPerformanceHistoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
