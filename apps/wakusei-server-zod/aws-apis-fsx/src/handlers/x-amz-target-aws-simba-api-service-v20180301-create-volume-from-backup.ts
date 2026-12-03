import { os } from '@orpc/server'
import {
  CreateVolumeFromBackupRequestSchema,
  CreateVolumeFromBackupResponseSchema,
} from '../components'

export const postXAmzTargetAWSSimbaAPIServiceV20180301CreateVolumeFromBackup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CreateVolumeFromBackup',
    description:
      'Creates a new Amazon FSx for NetApp ONTAP volume from an existing Amazon FSx volume backup.',
    successDescription: 'Success',
  })
  .input(CreateVolumeFromBackupRequestSchema)
  .output(CreateVolumeFromBackupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
