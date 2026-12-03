import { os } from '@orpc/server'
import {
  DeleteDataRepositoryAssociationRequestSchema,
  DeleteDataRepositoryAssociationResponseSchema,
} from '../components'

export const postXAmzTargetAWSSimbaAPIServiceV20180301DeleteDataRepositoryAssociation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DeleteDataRepositoryAssociation',
    description:
      'Deletes a data repository association on an Amazon FSx for Lustre file system. Deleting the data repository association unlinks the file system from the Amazon S3 bucket. When deleting a data repository association, you have the option of deleting the data in the file system that corresponds to the data repository association. Data repository associations are supported for all file systems except for <code>Scratch_1</code> deployment type.',
    successDescription: 'Success',
  })
  .input(DeleteDataRepositoryAssociationRequestSchema)
  .output(DeleteDataRepositoryAssociationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
