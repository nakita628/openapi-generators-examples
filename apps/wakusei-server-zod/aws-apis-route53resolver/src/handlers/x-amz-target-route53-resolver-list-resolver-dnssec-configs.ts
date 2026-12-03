import { os } from '@orpc/server'
import * as z from 'zod'
import { FiltersSchema, ListResolverDnssecConfigsResponseSchema } from '../components'

export const postXAmzTargetRoute53ResolverListResolverDnssecConfigs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.ListResolverDnssecConfigs',
    description:
      'Lists the configurations for DNSSEC validation that are associated with the current Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filters: z
        .intersection(
          FiltersSchema,
          z.any().meta({ description: 'An optional specification to return a subset of objects.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListResolverDnssecConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
