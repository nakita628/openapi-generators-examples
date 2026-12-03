import { os } from '@orpc/server'
import { DescribeAgentRequestSchema, DescribeAgentResponseSchema } from '../components'

export const postXAmzTargetFmrsServiceDescribeAgent = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.DescribeAgent',
    description:
      'Returns metadata about an DataSync agent, such as its name, endpoint type, and status.',
    successDescription: 'Success',
  })
  .input(DescribeAgentRequestSchema)
  .output(DescribeAgentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
