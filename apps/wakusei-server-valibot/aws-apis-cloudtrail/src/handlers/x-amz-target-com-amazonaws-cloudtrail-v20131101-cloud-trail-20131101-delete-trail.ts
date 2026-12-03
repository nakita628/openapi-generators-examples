import { os } from '@orpc/server'
import { DeleteTrailRequestSchema, DeleteTrailResponseSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteTrail = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeleteTrail',
    description:
      'Deletes a trail. This operation must be called from the region in which the trail was created. <code>DeleteTrail</code> cannot be called on the shadow trails (replicated trails in other regions) of a trail that is enabled in all regions.',
    successDescription: 'Success',
  })
  .input(DeleteTrailRequestSchema)
  .output(DeleteTrailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
