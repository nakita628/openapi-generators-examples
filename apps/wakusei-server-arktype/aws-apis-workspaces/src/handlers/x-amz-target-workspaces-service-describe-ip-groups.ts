import { os } from '@orpc/server'
import { DescribeIpGroupsRequestSchema, DescribeIpGroupsResultSchema } from '../components'

export const postXAmzTargetWorkspacesServiceDescribeIpGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.DescribeIpGroups',
    description: 'Describes one or more of your IP access control groups.',
    successDescription: 'Success',
  })
  .input(DescribeIpGroupsRequestSchema)
  .output(DescribeIpGroupsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
