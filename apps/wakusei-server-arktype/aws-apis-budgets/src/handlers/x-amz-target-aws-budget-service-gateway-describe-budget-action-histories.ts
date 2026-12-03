import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      AccountId: AccountIdSchema,
      BudgetName: BudgetNameSchema,
      ActionId: type(ActionIdSchema).and(
        type('unknown').describe(
          ' A system-generated universally unique identifier (UUID) for the action. ',
        ),
      ),
      'TimePeriod?': TimePeriodSchema,
    }),
  )
  .output(DescribeBudgetActionHistoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
