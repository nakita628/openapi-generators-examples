import { os } from '@orpc/server'
import { DescribeAgentsRequestSchema, DescribeAgentsResponseSchema } from '../components'

export const postXAmzTargetAWSPoseidonServiceV20151101DescribeAgents = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeAgents',
    description:
      'Lists agents or connectors as specified by ID or other filters. All agents/connectors associated with your user account can be listed if you call <code>DescribeAgents</code> as is without passing any parameters.',
    successDescription: 'Success',
  })
  .input(DescribeAgentsRequestSchema)
  .output(DescribeAgentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
