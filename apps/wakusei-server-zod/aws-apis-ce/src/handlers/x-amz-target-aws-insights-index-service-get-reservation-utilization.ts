import { os } from '@orpc/server'
import {
  GetReservationUtilizationRequestSchema,
  GetReservationUtilizationResponseSchema,
} from '../components'

export const postXAmzTargetAWSInsightsIndexServiceGetReservationUtilization = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.GetReservationUtilization',
    description:
      'Retrieves the reservation utilization for your account. Management account in an organization have access to member accounts. You can filter data by dimensions in a time period. You can use <code>GetDimensionValues</code> to determine the possible dimension values. Currently, you can group only by <code>SUBSCRIPTION_ID</code>. ',
    successDescription: 'Success',
  })
  .input(GetReservationUtilizationRequestSchema)
  .output(GetReservationUtilizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
