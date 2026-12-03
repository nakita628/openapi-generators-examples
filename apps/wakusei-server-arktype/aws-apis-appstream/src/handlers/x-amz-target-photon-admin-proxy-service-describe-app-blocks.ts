import { os } from '@orpc/server'
import { DescribeAppBlocksRequestSchema, DescribeAppBlocksResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceDescribeAppBlocks = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks',
    description: 'Retrieves a list that describes one or more app blocks.',
    successDescription: 'Success',
  })
  .input(DescribeAppBlocksRequestSchema)
  .output(DescribeAppBlocksResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
