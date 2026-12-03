import { os } from '@orpc/server'
import {
  DescribeImageBuildersRequestSchema,
  DescribeImageBuildersResultSchema,
} from '../components'

export const postXAmzTargetPhotonAdminProxyServiceDescribeImageBuilders = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders',
    description:
      'Retrieves a list that describes one or more specified image builders, if the image builder names are provided. Otherwise, all image builders in the account are described.',
    successDescription: 'Success',
  })
  .input(DescribeImageBuildersRequestSchema)
  .output(DescribeImageBuildersResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
