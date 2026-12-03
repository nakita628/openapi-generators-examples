import { os } from '@orpc/server'
import {
  DescribeResourceGroupsRequestSchema,
  DescribeResourceGroupsResponseSchema,
} from '../components'

export const postXAmzTargetInspectorServiceDescribeResourceGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.DescribeResourceGroups',
    description:
      'Describes the resource groups that are specified by the ARNs of the resource groups.',
    successDescription: 'Success',
  })
  .input(DescribeResourceGroupsRequestSchema)
  .output(DescribeResourceGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
