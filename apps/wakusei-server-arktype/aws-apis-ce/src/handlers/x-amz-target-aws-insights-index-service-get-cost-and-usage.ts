import { os } from '@orpc/server'
import { GetCostAndUsageRequestSchema, GetCostAndUsageResponseSchema } from '../components'

export const postXAmzTargetAWSInsightsIndexServiceGetCostAndUsage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsage',
    description:
      '<p>Retrieves cost and usage metrics for your account. You can specify which cost and usage-related metric that you want the request to return. For example, you can specify <code>BlendedCosts</code> or <code>UsageQuantity</code>. You can also filter and group your data by various dimensions, such as <code>SERVICE</code> or <code>AZ</code>, in a specific time range. For a complete list of valid dimensions, see the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_GetDimensionValues.html">GetDimensionValues</a> operation. Management account in an organization in Organizations have access to all member accounts.</p> <p>For information about filter limitations, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/billing-limits.html">Quotas and restrictions</a> in the <i>Billing and Cost Management User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(GetCostAndUsageRequestSchema)
  .output(GetCostAndUsageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
