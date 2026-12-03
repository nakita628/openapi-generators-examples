import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      FleetArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description('The ARN of the fleet.'),
      ),
    }),
  )
  .output(ListWebsiteCertificateAuthoritiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
