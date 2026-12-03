import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      FleetArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description('The ARN of the fleet.'),
      ),
    }),
  )
  .output(ListDomainsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
