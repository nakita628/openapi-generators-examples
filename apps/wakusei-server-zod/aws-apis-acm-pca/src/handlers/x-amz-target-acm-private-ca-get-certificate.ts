import { os } from '@orpc/server'
import { GetCertificateRequestSchema, GetCertificateResponseSchema } from '../components'

export const postXAmzTargetACMPrivateCAGetCertificate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ACMPrivateCA.GetCertificate',
    description:
      'Retrieves a certificate from your private CA or one that has been shared with you. The ARN of the certificate is returned when you call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_IssueCertificate.html">IssueCertificate</a> action. You must specify both the ARN of your private CA and the ARN of the issued certificate when calling the <b>GetCertificate</b> action. You can retrieve the certificate if it is in the <b>ISSUED</b> state. You can call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthorityAuditReport.html">CreateCertificateAuthorityAuditReport</a> action to create a report that contains information about all of the certificates issued and revoked by your private CA. ',
    successDescription: 'Success',
  })
  .input(GetCertificateRequestSchema)
  .output(GetCertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
