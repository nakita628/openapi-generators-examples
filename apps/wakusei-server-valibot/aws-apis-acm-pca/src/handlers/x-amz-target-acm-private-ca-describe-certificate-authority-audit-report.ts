import { os } from '@orpc/server'
import {
  DescribeCertificateAuthorityAuditReportRequestSchema,
  DescribeCertificateAuthorityAuditReportResponseSchema,
} from '../components'

export const postXAmzTargetACMPrivateCADescribeCertificateAuthorityAuditReport = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport',
    description:
      'Lists information about a specific audit report created by calling the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthorityAuditReport.html">CreateCertificateAuthorityAuditReport</a> action. Audit information is created every time the certificate authority (CA) private key is used. The private key is used when you call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_IssueCertificate.html">IssueCertificate</a> action or the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_RevokeCertificate.html">RevokeCertificate</a> action. ',
    successDescription: 'Success',
  })
  .input(DescribeCertificateAuthorityAuditReportRequestSchema)
  .output(DescribeCertificateAuthorityAuditReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
