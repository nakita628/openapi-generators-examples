import { os } from '@orpc/server'
import {
  GetCertificateAuthorityCertificateRequestSchema,
  GetCertificateAuthorityCertificateResponseSchema,
} from '../components'

export const postXAmzTargetACMPrivateCAGetCertificateAuthorityCertificate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate',
    description:
      'Retrieves the certificate and certificate chain for your private certificate authority (CA) or one that has been shared with you. Both the certificate and the chain are base64 PEM-encoded. The chain does not include the CA certificate. Each certificate in the chain signs the one before it. ',
    successDescription: 'Success',
  })
  .input(GetCertificateAuthorityCertificateRequestSchema)
  .output(GetCertificateAuthorityCertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
