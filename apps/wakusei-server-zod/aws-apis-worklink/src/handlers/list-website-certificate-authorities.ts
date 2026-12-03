import { os } from '@orpc/server'
import * as z from 'zod'
import { ListWebsiteCertificateAuthoritiesResponseSchema } from '../components'

export const postListWebsiteCertificateAuthorities = os
  .route({
    method: 'POST',
    path: '/listWebsiteCertificateAuthorities',
    description:
      'Retrieves a list of certificate authorities added for the current account and Region.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
    }),
  )
  .output(ListWebsiteCertificateAuthoritiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
