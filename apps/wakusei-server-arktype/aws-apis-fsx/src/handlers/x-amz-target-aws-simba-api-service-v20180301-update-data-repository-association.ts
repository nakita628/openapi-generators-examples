import { os } from '@orpc/server'
import {
  UpdateDataRepositoryAssociationRequestSchema,
  UpdateDataRepositoryAssociationResponseSchema,
} from '../components'

export const postXAmzTargetAWSSimbaAPIServiceV20180301UpdateDataRepositoryAssociation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSSimbaAPIService_v20180301.UpdateDataRepositoryAssociation',
    description:
      'Updates the configuration of an existing data repository association on an Amazon FSx for Lustre file system. Data repository associations are supported for all file systems except for <code>Scratch_1</code> deployment type.',
    successDescription: 'Success',
  })
  .input(UpdateDataRepositoryAssociationRequestSchema)
  .output(UpdateDataRepositoryAssociationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
