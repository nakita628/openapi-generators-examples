import { os } from '@orpc/server'
import * as z from 'zod'
import { AssociateWebsiteCertificateAuthorityResponseSchema } from '../components'

export const postAssociateWebsiteCertificateAuthority = os
  .route({
    method: 'POST',
    path: '/associateWebsiteCertificateAuthority',
    description:
      'Imports the root certificate of a certificate authority (CA) used to obtain TLS certificates used by associated websites within the company network.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    z.object({
      FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
      Certificate: z
        .string()
        .regex(
          /-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
        )
        .min(1)
        .max(8192)
        .meta({ description: 'The root certificate of the CA.' }),
      DisplayName: z
        .string()
        .max(100)
        .meta({ description: 'The certificate name to display.' })
        .exactOptional(),
    }),
  )
  .output(AssociateWebsiteCertificateAuthorityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
