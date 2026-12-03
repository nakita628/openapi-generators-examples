import { os } from '@orpc/server'
import {
  ListResourceSetResourcesRequestSchema,
  ListResourceSetResourcesResponseSchema,
} from '../components'

export const postXAmzTargetAWSFMS20180101ListResourceSetResources = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.ListResourceSetResources',
    description: 'Returns an array of resources that are currently associated to a resource set.',
    successDescription: 'Success',
  })
  .input(ListResourceSetResourcesRequestSchema)
  .output(ListResourceSetResourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
