import { os } from '@orpc/server'
import { type } from 'arktype'
import { CertificateSchema } from '../components'

export const getActionRemoveListenerCertificates = os
  .route({
    method: 'GET',
    path: '/#Action=RemoveListenerCertificates',
    description:
      'Removes the specified certificate from the certificate list for the specified HTTPS or TLS listener.',
    successDescription: 'Success',
  })
  .input(
    type({
      ListenerArn: type('string'),
      Certificates: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(CertificateSchema).array(),
      ),
      Action: type("'RemoveListenerCertificates'"),
      Version: type("'2015-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRemoveListenerCertificates = os
  .route({
    method: 'POST',
    path: '/#Action=RemoveListenerCertificates',
    description:
      'Removes the specified certificate from the certificate list for the specified HTTPS or TLS listener.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'RemoveListenerCertificates'"), Version: type("'2015-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
