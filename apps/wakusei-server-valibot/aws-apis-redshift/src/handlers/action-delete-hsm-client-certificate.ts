import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteHsmClientCertificate = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteHsmClientCertificate',
    description: 'Deletes the specified HSM client certificate.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      HsmClientCertificateIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      Action: v.literal('DeleteHsmClientCertificate'),
      Version: v.literal('2012-12-01'),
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
  .input(
    v.object({ Action: v.literal('DeleteHsmClientCertificate'), Version: v.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
