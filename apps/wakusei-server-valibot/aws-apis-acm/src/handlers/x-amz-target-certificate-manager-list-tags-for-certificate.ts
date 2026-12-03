import { os } from '@orpc/server'
import {
  ListTagsForCertificateRequestSchema,
  ListTagsForCertificateResponseSchema,
} from '../components'

export const postXAmzTargetCertificateManagerListTagsForCertificate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CertificateManager.ListTagsForCertificate',
    description:
      "Lists the tags that have been applied to the ACM certificate. Use the certificate's Amazon Resource Name (ARN) to specify the certificate. To add a tag to an ACM certificate, use the <a>AddTagsToCertificate</a> action. To delete a tag, use the <a>RemoveTagsFromCertificate</a> action. ",
    successDescription: 'Success',
  })
  .input(ListTagsForCertificateRequestSchema)
  .output(ListTagsForCertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
