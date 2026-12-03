import { os } from '@orpc/server'
import { DescribeBudgetRequestSchema, DescribeBudgetResponseSchema } from '../components'

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudget = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudget',
    description:
      '<p>Describes a budget.</p> <important> <p>The Request Syntax section shows the <code>BudgetLimit</code> syntax. For <code>PlannedBudgetLimits</code>, see the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_budgets_DescribeBudget.html#API_DescribeBudget_Examples">Examples</a> section. </p> </important>',
    successDescription: 'Success',
  })
  .input(DescribeBudgetRequestSchema)
  .output(DescribeBudgetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
