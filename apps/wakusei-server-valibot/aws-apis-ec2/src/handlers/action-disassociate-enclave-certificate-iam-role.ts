import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDisassociateEnclaveCertificateIamRole = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateEnclaveCertificateIamRole',
    description:
      "Disassociates an IAM role from an Certificate Manager (ACM) certificate. Disassociating an IAM role from an ACM certificate removes the Amazon S3 object that contains the certificate, certificate chain, and encrypted private key from the Amazon S3 bucket. It also revokes the IAM role's permission to use the KMS key used to encrypt the private key. This effectively revokes the role's permission to use the certificate.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      CertificateArn: v.string(),
      RoleArn: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DisassociateEnclaveCertificateIamRole'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('DisassociateEnclaveCertificateIamRole'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
