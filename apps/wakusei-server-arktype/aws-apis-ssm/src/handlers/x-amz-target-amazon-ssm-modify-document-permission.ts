import { os } from '@orpc/server'
import {
  ModifyDocumentPermissionRequestSchema,
  ModifyDocumentPermissionResponseSchema,
} from '../components'

export const postXAmzTargetAmazonSSMModifyDocumentPermission = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.ModifyDocumentPermission',
    description:
      'Shares a Amazon Web Services Systems Manager document (SSM document)publicly or privately. If you share a document privately, you must specify the Amazon Web Services user IDs for those people who can use the document. If you share a document publicly, you must specify <i>All</i> as the account ID.',
    successDescription: 'Success',
  })
  .input(ModifyDocumentPermissionRequestSchema)
  .output(ModifyDocumentPermissionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
