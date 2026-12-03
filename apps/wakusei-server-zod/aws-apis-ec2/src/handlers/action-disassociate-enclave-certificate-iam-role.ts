import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDisassociateEnclaveCertificateIamRole = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateEnclaveCertificateIamRole',
    description:
      "Disassociates an IAM role from an Certificate Manager (ACM) certificate. Disassociating an IAM role from an ACM certificate removes the Amazon S3 object that contains the certificate, certificate chain, and encrypted private key from the Amazon S3 bucket. It also revokes the IAM role's permission to use the KMS key used to encrypt the private key. This effectively revokes the role's permission to use the certificate.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      CertificateArn: z.string(),
      RoleArn: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DisassociateEnclaveCertificateIamRole'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('DisassociateEnclaveCertificateIamRole'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
