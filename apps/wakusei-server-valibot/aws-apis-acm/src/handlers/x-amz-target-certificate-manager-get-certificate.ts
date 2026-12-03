import { os } from '@orpc/server'
import { GetCertificateRequestSchema, GetCertificateResponseSchema } from '../components'

export const postXAmzTargetCertificateManagerGetCertificate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CertificateManager.GetCertificate',
    description:
      'Retrieves an Amazon-issued certificate and its certificate chain. The chain consists of the certificate of the issuing CA and the intermediate certificates of any other subordinate CAs. All of the certificates are base64 encoded. You can use <a href="https://wiki.openssl.org/index.php/Command_Line_Utilities">OpenSSL</a> to decode the certificates and inspect individual fields.',
    successDescription: 'Success',
  })
  .input(GetCertificateRequestSchema)
  .output(GetCertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
