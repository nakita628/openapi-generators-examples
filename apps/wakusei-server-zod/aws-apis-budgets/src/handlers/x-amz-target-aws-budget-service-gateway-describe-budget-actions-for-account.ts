import { os } from '@orpc/server'
import * as z from 'zod'
import { AccountIdSchema, DescribeBudgetActionsForAccountResponseSchema } from '../components'

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForAccount = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForAccount',
    description: ' Describes all of the budget actions for an account. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      AccountId: AccountIdSchema,
    }),
  )
  .output(DescribeBudgetActionsForAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
