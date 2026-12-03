import { os } from '@orpc/server'
import { DescribeTaskRequestSchema, DescribeTaskResponseSchema } from '../components'

export const postXAmzTargetFmrsServiceDescribeTask = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.DescribeTask',
    description: 'Returns metadata about a task.',
    successDescription: 'Success',
  })
  .input(DescribeTaskRequestSchema)
  .output(DescribeTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
