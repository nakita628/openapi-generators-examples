import { os } from '@orpc/server'
import { DescribeStacksRequestSchema, DescribeStacksResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceDescribeStacks = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.DescribeStacks',
    description:
      'Retrieves a list that describes one or more specified stacks, if the stack names are provided. Otherwise, all stacks in the account are described.',
    successDescription: 'Success',
  })
  .input(DescribeStacksRequestSchema)
  .output(DescribeStacksResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
