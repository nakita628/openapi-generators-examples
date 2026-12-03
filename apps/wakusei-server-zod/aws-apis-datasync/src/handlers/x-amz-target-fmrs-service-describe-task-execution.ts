import { os } from '@orpc/server'
import {
  DescribeTaskExecutionRequestSchema,
  DescribeTaskExecutionResponseSchema,
} from '../components'

export const postXAmzTargetFmrsServiceDescribeTaskExecution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.DescribeTaskExecution',
    description: 'Returns detailed metadata about a task that is being executed.',
    successDescription: 'Success',
  })
  .input(DescribeTaskExecutionRequestSchema)
  .output(DescribeTaskExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
