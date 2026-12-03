import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
      WebsiteCaId: z
        .string()
        .min(1)
        .max(256)
        .meta({ description: 'A unique identifier for the certificate authority.' }),
    }),
  )
  .output(DescribeWebsiteCertificateAuthorityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
