import { os } from '@orpc/server'
import { DescribeCertificateRequestSchema, DescribeCertificateResponseSchema } from '../components'

export const postXAmzTargetTransferServiceDescribeCertificate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.DescribeCertificate',
    description: "Describes the certificate that's identified by the <code>CertificateId</code>.",
    successDescription: 'Success',
  })
  .input(DescribeCertificateRequestSchema)
  .output(DescribeCertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
