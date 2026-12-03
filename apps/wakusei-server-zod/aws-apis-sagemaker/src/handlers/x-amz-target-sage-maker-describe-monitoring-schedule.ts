import { os } from '@orpc/server'
import {
  DescribeMonitoringScheduleRequestSchema,
  DescribeMonitoringScheduleResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribeMonitoringSchedule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeMonitoringSchedule',
    description: 'Describes the schedule for a monitoring job.',
    successDescription: 'Success',
  })
  .input(DescribeMonitoringScheduleRequestSchema)
  .output(DescribeMonitoringScheduleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
