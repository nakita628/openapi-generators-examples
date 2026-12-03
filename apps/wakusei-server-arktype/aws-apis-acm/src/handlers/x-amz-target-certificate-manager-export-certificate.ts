import { os } from '@orpc/server'
import { ExportCertificateRequestSchema, ExportCertificateResponseSchema } from '../components'

export const postXAmzTargetCertificateManagerExportCertificate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CertificateManager.ExportCertificate',
    description:
      '<p>Exports a private certificate issued by a private certificate authority (CA) for use anywhere. The exported file contains the certificate, the certificate chain, and the encrypted private 2048-bit RSA key associated with the public key that is embedded in the certificate. For security, you must assign a passphrase for the private key when exporting it. </p> <p>For information about exporting and formatting a certificate using the ACM console or CLI, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-export-private.html">Export a Private Certificate</a>.</p>',
    successDescription: 'Success',
  })
  .input(ExportCertificateRequestSchema)
  .output(ExportCertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
