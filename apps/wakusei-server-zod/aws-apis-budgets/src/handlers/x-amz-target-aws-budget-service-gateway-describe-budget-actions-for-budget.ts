import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      AccountId: AccountIdSchema,
      BudgetName: BudgetNameSchema,
    }),
  )
  .output(DescribeBudgetActionsForBudgetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
