import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
    }),
  )
  .output(ListWebsiteAuthorizationProvidersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
