import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteSigningCertificate = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteSigningCertificate',
    description:
      '<p>Deletes a signing certificate associated with the specified IAM user.</p> <p>If you do not specify a user name, IAM determines the user name implicitly based on the Amazon Web Services access key ID signing the request. This operation works for access keys under the Amazon Web Services account. Consequently, you can use this operation to manage Amazon Web Services account root user credentials even if the Amazon Web Services account has no associated IAM users.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'UserName?': type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      CertificateId: type('string')
        .and(/[\w]+/)
        .narrow((data, ctx) => [...data].length >= 24 || ctx.mustBe('at least 24 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: type("'DeleteSigningCertificate'"),
      Version: type("'2010-05-08'"),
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
  .input(type({ Action: type("'DeleteSigningCertificate'"), Version: type("'2010-05-08'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
