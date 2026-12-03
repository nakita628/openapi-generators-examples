import { os } from '@orpc/server'
import { DescribeCertificateRequestSchema, DescribeCertificateResponseSchema } from '../components'

export const postXAmzTargetCertificateManagerDescribeCertificate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CertificateManager.DescribeCertificate',
    description:
      '<p>Returns detailed metadata about the specified ACM certificate.</p> <p>If you have just created a certificate using the <code>RequestCertificate</code> action, there is a delay of several seconds before you can retrieve information about it.</p>',
    successDescription: 'Success',
  })
  .input(DescribeCertificateRequestSchema)
  .output(DescribeCertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
