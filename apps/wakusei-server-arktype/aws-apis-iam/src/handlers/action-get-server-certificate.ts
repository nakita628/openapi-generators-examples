import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionGetServerCertificate = os
  .route({
    method: 'GET',
    path: '/#Action=GetServerCertificate',
    description:
      '<p>Retrieves information about the specified server certificate stored in IAM.</p> <p>For more information about working with server certificates, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_server-certs.html">Working with server certificates</a> in the <i>IAM User Guide</i>. This topic includes a list of Amazon Web Services services that can use the server certificates that you manage with IAM.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      ServerCertificateName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: type("'GetServerCertificate'"),
      Version: type("'2010-05-08'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetServerCertificate = os
  .route({
    method: 'POST',
    path: '/#Action=GetServerCertificate',
    description:
      '<p>Retrieves information about the specified server certificate stored in IAM.</p> <p>For more information about working with server certificates, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_server-certs.html">Working with server certificates</a> in the <i>IAM User Guide</i>. This topic includes a list of Amazon Web Services services that can use the server certificates that you manage with IAM.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'GetServerCertificate'"), Version: type("'2010-05-08'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
