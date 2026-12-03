import { os } from '@orpc/server'
import * as z from 'zod'
import { FiltersSchema, ListResolverEndpointsResponseSchema } from '../components'

export const postXAmzTargetRoute53ResolverListResolverEndpoints = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.ListResolverEndpoints',
    description:
      'Lists all the Resolver endpoints that were created using the current Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filters: z
        .intersection(
          FiltersSchema,
          z
            .any()
            .meta({
              description:
                '<p>An optional specification to return a subset of Resolver endpoints, such as all inbound Resolver endpoints.</p> <note> <p>If you submit a second or subsequent <code>ListResolverEndpoints</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListResolverEndpointsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
