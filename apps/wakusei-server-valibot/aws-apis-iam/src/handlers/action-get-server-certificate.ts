import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionGetServerCertificate = os
  .route({
    method: 'GET',
    path: '/#Action=GetServerCertificate',
    description:
      '<p>Retrieves information about the specified server certificate stored in IAM.</p> <p>For more information about working with server certificates, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_server-certs.html">Working with server certificates</a> in the <i>IAM User Guide</i>. This topic includes a list of Amazon Web Services services that can use the server certificates that you manage with IAM.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ServerCertificateName: v.pipe(
        v.string(),
        v.regex(/[\w+=,.@-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      Action: v.literal('GetServerCertificate'),
      Version: v.literal('2010-05-08'),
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
  .input(v.object({ Action: v.literal('GetServerCertificate'), Version: v.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
