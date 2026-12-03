import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      WebsiteCaId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A unique identifier for the CA.'),
    }),
  )
  .output(DisassociateWebsiteCertificateAuthorityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
