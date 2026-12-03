import { os } from '@orpc/server'
import { DeleteCertificateRequestSchema } from '../components'

export const postXAmzTargetTransferServiceDeleteCertificate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.DeleteCertificate',
    description:
      "Deletes the certificate that's specified in the <code>CertificateId</code> parameter.",
    successDescription: 'Success',
  })
  .input(DeleteCertificateRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
