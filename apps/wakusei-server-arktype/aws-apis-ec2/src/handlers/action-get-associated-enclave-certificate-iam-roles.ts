import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionGetAssociatedEnclaveCertificateIamRoles = os
  .route({
    method: 'GET',
    path: '/#Action=GetAssociatedEnclaveCertificateIamRoles',
    description:
      "Returns the IAM roles that are associated with the specified ACM (ACM) certificate. It also returns the name of the Amazon S3 bucket and the Amazon S3 object key where the certificate, certificate chain, and encrypted private key bundle are stored, and the ARN of the KMS key that's used to encrypt the private key.",
    successDescription: 'Success',
  })
  .input(
    type({
      CertificateArn: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'GetAssociatedEnclaveCertificateIamRoles'"),
      Version: type("'2016-11-15'"),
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
    type({
      Action: type("'GetAssociatedEnclaveCertificateIamRoles'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
