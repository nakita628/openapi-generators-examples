import { os } from '@orpc/server'
import {
  GetContainerAPIMetadataRequestSchema,
  GetContainerAPIMetadataResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128GetContainerAPIMetadata = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetContainerAPIMetadata',
    description:
      'Returns information about Amazon Lightsail containers, such as the current version of the Lightsail Control (lightsailctl) plugin.',
    successDescription: 'Success',
  })
  .input(GetContainerAPIMetadataRequestSchema)
  .output(GetContainerAPIMetadataResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
