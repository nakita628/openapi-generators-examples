import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      Certificate: type('string')
        .and(
          /-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))
        .describe('The root certificate of the CA.'),
      'DisplayName?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The certificate name to display.'),
    }),
  )
  .output(AssociateWebsiteCertificateAuthorityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
