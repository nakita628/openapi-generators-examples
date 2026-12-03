import { os } from '@orpc/server'
import {
  GetCostAndUsageWithResourcesRequestSchema,
  GetCostAndUsageWithResourcesResponseSchema,
} from '../components'

export const postXAmzTargetAWSInsightsIndexServiceGetCostAndUsageWithResources = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsageWithResources',
    description:
      '<p>Retrieves cost and usage metrics with resources for your account. You can specify which cost and usage-related metric, such as <code>BlendedCosts</code> or <code>UsageQuantity</code>, that you want the request to return. You can also filter and group your data by various dimensions, such as <code>SERVICE</code> or <code>AZ</code>, in a specific time range. For a complete list of valid dimensions, see the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_GetDimensionValues.html">GetDimensionValues</a> operation. Management account in an organization in Organizations have access to all member accounts. This API is currently available for the Amazon Elastic Compute Cloud – Compute service only.</p> <note> <p>This is an opt-in only feature. You can enable this feature from the Cost Explorer Settings page. For information about how to access the Settings page, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/ce-access.html">Controlling Access for Cost Explorer</a> in the <i>Billing and Cost Management User Guide</i>.</p> </note>',
    successDescription: 'Success',
  })
  .input(GetCostAndUsageWithResourcesRequestSchema)
  .output(GetCostAndUsageWithResourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
