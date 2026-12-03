import { os } from '@orpc/server'
import { CreateVolumeRequestSchema, CreateVolumeResponseSchema } from '../components'

export const postXAmzTargetAWSSimbaAPIServiceV20180301CreateVolume = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CreateVolume',
    description: 'Creates an FSx for ONTAP or Amazon FSx for OpenZFS storage volume.',
    successDescription: 'Success',
  })
  .input(CreateVolumeRequestSchema)
  .output(CreateVolumeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
