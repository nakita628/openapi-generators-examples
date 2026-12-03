import { os } from '@orpc/server'
import {
  DescribeDocumentPermissionRequestSchema,
  DescribeDocumentPermissionResponseSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDescribeDocumentPermission = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeDocumentPermission',
    description:
      "Describes the permissions for a Amazon Web Services Systems Manager document (SSM document). If you created the document, you are the owner. If a document is shared, it can either be shared privately (by specifying a user's Amazon Web Services account ID) or publicly (<i>All</i>). ",
    successDescription: 'Success',
  })
  .input(DescribeDocumentPermissionRequestSchema)
  .output(DescribeDocumentPermissionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
