import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteHsmClientCertificate = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteHsmClientCertificate',
    description: 'Deletes the specified HSM client certificate.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      HsmClientCertificateIdentifier: z.string().max(2147483647),
      Action: z.literal('DeleteHsmClientCertificate'),
      Version: z.literal('2012-12-01'),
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
    z.object({ Action: z.literal('DeleteHsmClientCertificate'), Version: z.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
