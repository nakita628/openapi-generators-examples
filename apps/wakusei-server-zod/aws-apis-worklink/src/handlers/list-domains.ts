import { os } from '@orpc/server'
import * as z from 'zod'
import { ListDomainsResponseSchema } from '../components'

export const postListDomains = os
  .route({
    method: 'POST',
    path: '/listDomains',
    description: 'Retrieves a list of domains associated to a specified fleet.',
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
  .output(ListDomainsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
