import { os } from '@orpc/server'
import {
  DescribeWorkspaceImagesRequestSchema,
  DescribeWorkspaceImagesResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceDescribeWorkspaceImages = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages',
    description:
      'Retrieves a list that describes one or more specified images, if the image identifiers are provided. Otherwise, all images in the account are described. ',
    successDescription: 'Success',
  })
  .input(DescribeWorkspaceImagesRequestSchema)
  .output(DescribeWorkspaceImagesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
