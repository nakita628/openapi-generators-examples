import { os } from '@orpc/server'
import * as z from 'zod'
import { ListServicesResponseSchema, ServiceFiltersSchema } from '../components'

export const postXAmzTargetRoute53AutoNamingV20170314ListServices = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53AutoNaming_v20170314.ListServices',
    description:
      'Lists summary information for all the services that are associated with one or more specified namespaces.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filters: z
        .intersection(
          ServiceFiltersSchema,
          z
            .any()
            .meta({
              description:
                '<p>A complex type that contains specifications for the namespaces that you want to list services for. </p> <p>If you specify more than one filter, an operation must match all filters to be returned by <code>ListServices</code>.</p>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListServicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
