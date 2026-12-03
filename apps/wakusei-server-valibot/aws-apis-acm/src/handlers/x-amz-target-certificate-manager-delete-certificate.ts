import { os } from '@orpc/server'
import { DeleteCertificateRequestSchema } from '../components'

export const postXAmzTargetCertificateManagerDeleteCertificate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CertificateManager.DeleteCertificate',
    description:
      '<p>Deletes a certificate and its associated private key. If this action succeeds, the certificate no longer appears in the list that can be displayed by calling the <a>ListCertificates</a> action or be retrieved by calling the <a>GetCertificate</a> action. The certificate will not be available for use by Amazon Web Services services integrated with ACM. </p> <note> <p>You cannot delete an ACM certificate that is being used by another Amazon Web Services service. To delete a certificate that is in use, the certificate association must first be removed.</p> </note>',
    successDescription: 'Success',
  })
  .input(DeleteCertificateRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
