import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListWebsiteAuthorizationProvidersResponseSchema } from '../components'

export const postListWebsiteAuthorizationProviders = os
  .route({
    method: 'POST',
    path: '/listWebsiteAuthorizationProviders',
    description:
      'Retrieves a list of website authorization providers associated with a specified fleet.',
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
  .output(ListWebsiteAuthorizationProvidersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
