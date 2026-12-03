import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AccountIdSchema,
  BudgetNameSchema,
  DescribeBudgetActionsForBudgetResponseSchema,
} from '../components'

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForBudget = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForBudget',
    description: ' Describes all of the budget actions for a budget. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      AccountId: AccountIdSchema,
      BudgetName: BudgetNameSchema,
    }),
  )
  .output(DescribeBudgetActionsForBudgetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
