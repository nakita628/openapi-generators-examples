import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
      WebsiteCaId: z
        .string()
        .min(1)
        .max(256)
        .meta({ description: 'A unique identifier for the CA.' }),
    }),
  )
  .output(DisassociateWebsiteCertificateAuthorityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
