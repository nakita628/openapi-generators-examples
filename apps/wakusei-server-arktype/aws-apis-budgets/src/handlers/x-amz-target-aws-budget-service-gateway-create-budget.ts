import { os } from '@orpc/server'
import { CreateBudgetRequestSchema, CreateBudgetResponseSchema } from '../components'

export const postXAmzTargetAWSBudgetServiceGatewayCreateBudget = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSBudgetServiceGateway.CreateBudget',
    description:
      '<p>Creates a budget and, if included, notifications and subscribers. </p> <important> <p>Only one of <code>BudgetLimit</code> or <code>PlannedBudgetLimits</code> can be present in the syntax at one time. Use the syntax that matches your case. The Request Syntax section shows the <code>BudgetLimit</code> syntax. For <code>PlannedBudgetLimits</code>, see the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_budgets_CreateBudget.html#API_CreateBudget_Examples">Examples</a> section. </p> </important>',
    successDescription: 'Success',
  })
  .input(CreateBudgetRequestSchema)
  .output(CreateBudgetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
