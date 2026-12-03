import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteSigningCertificate = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteSigningCertificate',
    description:
      '<p>Deletes a signing certificate associated with the specified IAM user.</p> <p>If you do not specify a user name, IAM determines the user name implicitly based on the Amazon Web Services access key ID signing the request. This operation works for access keys under the Amazon Web Services account. Consequently, you can use this operation to manage Amazon Web Services account root user credentials even if the Amazon Web Services account has no associated IAM users.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      UserName: v.optional(
        v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
      ),
      CertificateId: v.pipe(
        v.string(),
        v.regex(/[\w]+/),
        v.minCodePoints(24),
        v.maxCodePoints(128),
      ),
      Action: v.literal('DeleteSigningCertificate'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteSigningCertificate = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteSigningCertificate',
    description:
      '<p>Deletes a signing certificate associated with the specified IAM user.</p> <p>If you do not specify a user name, IAM determines the user name implicitly based on the Amazon Web Services access key ID signing the request. This operation works for access keys under the Amazon Web Services account. Consequently, you can use this operation to manage Amazon Web Services account root user credentials even if the Amazon Web Services account has no associated IAM users.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('DeleteSigningCertificate'), Version: v.literal('2010-05-08') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
