import { os } from '@orpc/server'
import {
  ListDiscoveredResourcesRequestSchema,
  ListDiscoveredResourcesResponseSchema,
} from '../components'

export const postXAmzTargetAWSFMS20180101ListDiscoveredResources = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources',
    description:
      "Returns an array of resources in the organization's accounts that are available to be associated with a resource set.",
    successDescription: 'Success',
  })
  .input(ListDiscoveredResourcesRequestSchema)
  .output(ListDiscoveredResourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
