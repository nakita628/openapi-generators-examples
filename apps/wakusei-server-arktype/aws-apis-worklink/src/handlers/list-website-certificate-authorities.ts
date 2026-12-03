import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
    }),
  )
  .output(ListWebsiteCertificateAuthoritiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
