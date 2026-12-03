import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDisassociateEnclaveCertificateIamRole = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateEnclaveCertificateIamRole',
    description:
      "Disassociates an IAM role from an Certificate Manager (ACM) certificate. Disassociating an IAM role from an ACM certificate removes the Amazon S3 object that contains the certificate, certificate chain, and encrypted private key from the Amazon S3 bucket. It also revokes the IAM role's permission to use the KMS key used to encrypt the private key. This effectively revokes the role's permission to use the certificate.",
    successDescription: 'Success',
  })
  .input(
    type({
      CertificateArn: type('string'),
      RoleArn: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DisassociateEnclaveCertificateIamRole'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisassociateEnclaveCertificateIamRole = os
  .route({
    method: 'POST',
    path: '/#Action=DisassociateEnclaveCertificateIamRole',
    description:
      "Disassociates an IAM role from an Certificate Manager (ACM) certificate. Disassociating an IAM role from an ACM certificate removes the Amazon S3 object that contains the certificate, certificate chain, and encrypted private key from the Amazon S3 bucket. It also revokes the IAM role's permission to use the KMS key used to encrypt the private key. This effectively revokes the role's permission to use the certificate.",
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'DisassociateEnclaveCertificateIamRole'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
