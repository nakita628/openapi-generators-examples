import { os } from '@orpc/server'
import * as v from 'valibot'
import { AccountIdSchema, DescribeBudgetNotificationsForAccountResponseSchema } from '../components'

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetNotificationsForAccount = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount',
    description: ' Lists the budget names and notifications that are associated with an account. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      AccountId: AccountIdSchema,
    }),
  )
  .output(DescribeBudgetNotificationsForAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
