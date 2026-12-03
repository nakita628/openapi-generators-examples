import { os } from '@orpc/server'
import * as z from 'zod'
import { AccountIdSchema, DescribeBudgetsResponseSchema } from '../components'

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgets',
    description:
      '<p>Lists the budgets that are associated with an account.</p> <important> <p>The Request Syntax section shows the <code>BudgetLimit</code> syntax. For <code>PlannedBudgetLimits</code>, see the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_budgets_DescribeBudgets.html#API_DescribeBudgets_Examples">Examples</a> section. </p> </important>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      AccountId: z.intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The <code>accountId</code> that is associated with the budgets that you want descriptions of.',
          }),
      ),
    }),
  )
  .output(DescribeBudgetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
