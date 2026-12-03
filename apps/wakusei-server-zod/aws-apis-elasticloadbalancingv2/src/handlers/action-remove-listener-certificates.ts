import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ListenerArn: z.string(),
      Certificates: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(CertificateSchema),
      ),
      Action: z.literal('RemoveListenerCertificates'),
      Version: z.literal('2015-12-01'),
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
  .input(
    z.object({ Action: z.literal('RemoveListenerCertificates'), Version: z.literal('2015-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
