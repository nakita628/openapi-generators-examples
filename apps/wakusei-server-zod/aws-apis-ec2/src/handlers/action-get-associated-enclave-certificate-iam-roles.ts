import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionGetAssociatedEnclaveCertificateIamRoles = os
  .route({
    method: 'GET',
    path: '/#Action=GetAssociatedEnclaveCertificateIamRoles',
    description:
      "Returns the IAM roles that are associated with the specified ACM (ACM) certificate. It also returns the name of the Amazon S3 bucket and the Amazon S3 object key where the certificate, certificate chain, and encrypted private key bundle are stored, and the ARN of the KMS key that's used to encrypt the private key.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      CertificateArn: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('GetAssociatedEnclaveCertificateIamRoles'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetAssociatedEnclaveCertificateIamRoles = os
  .route({
    method: 'POST',
    path: '/#Action=GetAssociatedEnclaveCertificateIamRoles',
    description:
      "Returns the IAM roles that are associated with the specified ACM (ACM) certificate. It also returns the name of the Amazon S3 bucket and the Amazon S3 object key where the certificate, certificate chain, and encrypted private key bundle are stored, and the ARN of the KMS key that's used to encrypt the private key.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('GetAssociatedEnclaveCertificateIamRoles'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
