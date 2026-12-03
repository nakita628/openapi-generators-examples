import { os } from '@orpc/server'
import * as v from 'valibot'
import { AccountIdSchema, DescribeBudgetActionsForAccountResponseSchema } from '../components'

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForAccount = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForAccount',
    description: ' Describes all of the budget actions for an account. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      AccountId: AccountIdSchema,
    }),
  )
  .output(DescribeBudgetActionsForAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
