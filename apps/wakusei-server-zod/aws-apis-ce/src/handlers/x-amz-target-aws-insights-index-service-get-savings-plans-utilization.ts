import { os } from '@orpc/server'
import {
  GetSavingsPlansUtilizationRequestSchema,
  GetSavingsPlansUtilizationResponseSchema,
} from '../components'

export const postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilization = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilization',
    description:
      "<p>Retrieves the Savings Plans utilization for your account across date ranges with daily or monthly granularity. Management account in an organization have access to member accounts. You can use <code>GetDimensionValues</code> in <code>SAVINGS_PLANS</code> to determine the possible dimension values.</p> <note> <p>You can't group by any dimension values for <code>GetSavingsPlansUtilization</code>.</p> </note>",
    successDescription: 'Success',
  })
  .input(GetSavingsPlansUtilizationRequestSchema)
  .output(GetSavingsPlansUtilizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
