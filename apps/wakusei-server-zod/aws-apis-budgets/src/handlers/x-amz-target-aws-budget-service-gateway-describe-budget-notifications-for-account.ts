import { os } from '@orpc/server'
import * as z from 'zod'
import { AccountIdSchema, DescribeBudgetNotificationsForAccountResponseSchema } from '../components'

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetNotificationsForAccount = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount',
    description: ' Lists the budget names and notifications that are associated with an account. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      AccountId: AccountIdSchema,
    }),
  )
  .output(DescribeBudgetNotificationsForAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
