import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteHsmClientCertificate = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteHsmClientCertificate',
    description: 'Deletes the specified HSM client certificate.',
    successDescription: 'Success',
  })
  .input(
    type({
      HsmClientCertificateIdentifier: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      Action: type("'DeleteHsmClientCertificate'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteHsmClientCertificate = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteHsmClientCertificate',
    description: 'Deletes the specified HSM client certificate.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteHsmClientCertificate'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
