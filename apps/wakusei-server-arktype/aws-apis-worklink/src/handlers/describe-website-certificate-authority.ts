import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeWebsiteCertificateAuthorityResponseSchema } from '../components'

export const postDescribeWebsiteCertificateAuthority = os
  .route({
    method: 'POST',
    path: '/describeWebsiteCertificateAuthority',
    description: 'Provides information about the certificate authority.',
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
        .describe('A unique identifier for the certificate authority.'),
    }),
  )
  .output(DescribeWebsiteCertificateAuthorityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
