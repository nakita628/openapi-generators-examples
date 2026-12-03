import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionUpdateSigningCertificate = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateSigningCertificate',
    description:
      "<p>Changes the status of the specified user signing certificate from active to disabled, or vice versa. This operation can be used to disable an IAM user's signing certificate as part of a certificate rotation work flow.</p> <p>If the <code>UserName</code> field is not specified, the user name is determined implicitly based on the Amazon Web Services access key ID used to sign the request. This operation works for access keys under the Amazon Web Services account. Consequently, you can use this operation to manage Amazon Web Services account root user credentials even if the Amazon Web Services account has no associated users.</p>",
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
      Status: v.picklist(['Active', 'Inactive']),
      Action: v.literal('UpdateSigningCertificate'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateSigningCertificate = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateSigningCertificate',
    description:
      "<p>Changes the status of the specified user signing certificate from active to disabled, or vice versa. This operation can be used to disable an IAM user's signing certificate as part of a certificate rotation work flow.</p> <p>If the <code>UserName</code> field is not specified, the user name is determined implicitly based on the Amazon Web Services access key ID used to sign the request. This operation works for access keys under the Amazon Web Services account. Consequently, you can use this operation to manage Amazon Web Services account root user credentials even if the Amazon Web Services account has no associated users.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('UpdateSigningCertificate'), Version: v.literal('2010-05-08') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
