import { os } from '@orpc/server'
import {
  UpdateSMBFileShareVisibilityInputSchema,
  UpdateSMBFileShareVisibilityOutputSchema,
} from '../components'

export const postXAmzTargetStorageGateway20130630UpdateSMBFileShareVisibility = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShareVisibility',
    description:
      'Controls whether the shares on an S3 File Gateway are visible in a net view or browse list. The operation is only supported for S3 File Gateways.',
    successDescription: 'Success',
  })
  .input(UpdateSMBFileShareVisibilityInputSchema)
  .output(UpdateSMBFileShareVisibilityOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
