import { os } from '@orpc/server'
import {
  DescribeClientPropertiesRequestSchema,
  DescribeClientPropertiesResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceDescribeClientProperties = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.DescribeClientProperties',
    description: 'Retrieves a list that describes one or more specified Amazon WorkSpaces clients.',
    successDescription: 'Success',
  })
  .input(DescribeClientPropertiesRequestSchema)
  .output(DescribeClientPropertiesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
