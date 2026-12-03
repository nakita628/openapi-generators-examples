import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      AccountId: AccountIdSchema,
      BudgetName: BudgetNameSchema,
    }),
  )
  .output(DescribeBudgetActionsForBudgetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
