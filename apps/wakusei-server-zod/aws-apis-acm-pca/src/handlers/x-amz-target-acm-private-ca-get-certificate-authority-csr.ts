import { os } from '@orpc/server'
import {
  GetCertificateAuthorityCsrRequestSchema,
  GetCertificateAuthorityCsrResponseSchema,
} from '../components'

export const postXAmzTargetACMPrivateCAGetCertificateAuthorityCsr = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCsr',
    description:
      'Retrieves the certificate signing request (CSR) for your private certificate authority (CA). The CSR is created when you call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action. Sign the CSR with your Amazon Web Services Private CA-hosted or on-premises root or subordinate CA. Then import the signed certificate back into Amazon Web Services Private CA by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ImportCertificateAuthorityCertificate.html">ImportCertificateAuthorityCertificate</a> action. The CSR is returned as a base64 PEM-encoded string. ',
    successDescription: 'Success',
  })
  .input(GetCertificateAuthorityCsrRequestSchema)
  .output(GetCertificateAuthorityCsrResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
