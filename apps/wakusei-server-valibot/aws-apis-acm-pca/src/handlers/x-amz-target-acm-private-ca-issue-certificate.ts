import { os } from '@orpc/server'
import { IssueCertificateRequestSchema, IssueCertificateResponseSchema } from '../components'

export const postXAmzTargetACMPrivateCAIssueCertificate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ACMPrivateCA.IssueCertificate',
    description:
      '<p>Uses your private certificate authority (CA), or one that has been shared with you, to issue a client certificate. This action returns the Amazon Resource Name (ARN) of the certificate. You can retrieve the certificate by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_GetCertificate.html">GetCertificate</a> action and specifying the ARN. </p> <note> <p>You cannot use the ACM <b>ListCertificateAuthorities</b> action to retrieve the ARNs of the certificates that you issue by using Amazon Web Services Private CA.</p> </note>',
    successDescription: 'Success',
  })
  .input(IssueCertificateRequestSchema)
  .output(IssueCertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
