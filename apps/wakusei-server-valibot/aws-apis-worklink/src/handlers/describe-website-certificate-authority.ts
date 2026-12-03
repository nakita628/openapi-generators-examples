import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      FleetArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description('The ARN of the fleet.'),
      ),
      WebsiteCaId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('A unique identifier for the certificate authority.'),
      ),
    }),
  )
  .output(DescribeWebsiteCertificateAuthorityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
