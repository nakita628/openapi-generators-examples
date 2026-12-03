import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccountIdSchema, DescribeBudgetActionsForAccountResponseSchema } from '../components'

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForAccount = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForAccount',
    description: ' Describes all of the budget actions for an account. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      AccountId: AccountIdSchema,
    }),
  )
  .output(DescribeBudgetActionsForAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
