import { os } from '@orpc/server'
import {
  DescribeAgentVersionsRequestSchema,
  DescribeAgentVersionsResultSchema,
} from '../components'

export const postXAmzTargetOpsWorks20130218DescribeAgentVersions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.DescribeAgentVersions',
    description:
      'Describes the available AWS OpsWorks Stacks agent versions. You must specify a stack ID or a configuration manager. <code>DescribeAgentVersions</code> returns a list of available agent versions for the specified stack or configuration manager.',
    successDescription: 'Success',
  })
  .input(DescribeAgentVersionsRequestSchema)
  .output(DescribeAgentVersionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
