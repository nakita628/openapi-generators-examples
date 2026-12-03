import { os } from '@orpc/server'
import {
  CreateCertificateAuthorityAuditReportRequestSchema,
  CreateCertificateAuthorityAuditReportResponseSchema,
} from '../components'

export const postXAmzTargetACMPrivateCACreateCertificateAuthorityAuditReport = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthorityAuditReport',
    description:
      '<p>Creates an audit report that lists every time that your CA private key is used. The report is saved in the Amazon S3 bucket that you specify on input. The <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_IssueCertificate.html">IssueCertificate</a> and <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_RevokeCertificate.html">RevokeCertificate</a> actions use the private key. </p> <note> <p>Both Amazon Web Services Private CA and the IAM principal must have permission to write to the S3 bucket that you specify. If the IAM principal making the call does not have permission to write to the bucket, then an exception is thrown. For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/crl-planning.html#s3-policies">Access policies for CRLs in Amazon S3</a>.</p> </note> <p>Amazon Web Services Private CA assets that are stored in Amazon S3 can be protected with encryption. For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/PcaAuditReport.html#audit-report-encryption">Encrypting Your Audit Reports</a>.</p> <note> <p>You can generate a maximum of one report every 30 minutes.</p> </note>',
    successDescription: 'Success',
  })
  .input(CreateCertificateAuthorityAuditReportRequestSchema)
  .output(CreateCertificateAuthorityAuditReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
