import { os } from '@orpc/server'
import * as v from 'valibot'
import { DisassociateWebsiteCertificateAuthorityResponseSchema } from '../components'

export const postDisassociateWebsiteCertificateAuthority = os
  .route({
    method: 'POST',
    path: '/disassociateWebsiteCertificateAuthority',
    description: 'Removes a certificate authority (CA).',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    v.object({
      FleetArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description('The ARN of the fleet.'),
      ),
      WebsiteCaId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('A unique identifier for the CA.'),
      ),
    }),
  )
  .output(DisassociateWebsiteCertificateAuthorityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
