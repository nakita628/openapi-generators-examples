import { os } from '@orpc/server'
import { UpdateVolumeRequestSchema, UpdateVolumeResponseSchema } from '../components'

export const postXAmzTargetAWSSimbaAPIServiceV20180301UpdateVolume = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSSimbaAPIService_v20180301.UpdateVolume',
    description:
      'Updates the configuration of an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume.',
    successDescription: 'Success',
  })
  .input(UpdateVolumeRequestSchema)
  .output(UpdateVolumeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
