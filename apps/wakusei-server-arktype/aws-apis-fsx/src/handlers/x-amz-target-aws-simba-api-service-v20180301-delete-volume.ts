import { os } from '@orpc/server'
import { DeleteVolumeRequestSchema, DeleteVolumeResponseSchema } from '../components'

export const postXAmzTargetAWSSimbaAPIServiceV20180301DeleteVolume = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DeleteVolume',
    description: 'Deletes an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume.',
    successDescription: 'Success',
  })
  .input(DeleteVolumeRequestSchema)
  .output(DeleteVolumeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
