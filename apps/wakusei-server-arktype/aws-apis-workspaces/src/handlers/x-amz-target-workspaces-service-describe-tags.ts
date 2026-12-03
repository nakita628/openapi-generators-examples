import { os } from '@orpc/server'
import { DescribeTagsRequestSchema, DescribeTagsResultSchema } from '../components'

export const postXAmzTargetWorkspacesServiceDescribeTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.DescribeTags',
    description: 'Describes the specified tags for the specified WorkSpaces resource.',
    successDescription: 'Success',
  })
  .input(DescribeTagsRequestSchema)
  .output(DescribeTagsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
