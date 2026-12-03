import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ListenerArn: v.string(),
      Certificates: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(CertificateSchema),
      ),
      Action: v.literal('RemoveListenerCertificates'),
      Version: v.literal('2015-12-01'),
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
    v.object({ Action: v.literal('RemoveListenerCertificates'), Version: v.literal('2015-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
