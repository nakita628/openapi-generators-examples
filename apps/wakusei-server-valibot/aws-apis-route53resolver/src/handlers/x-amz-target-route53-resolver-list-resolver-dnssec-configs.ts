import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filters: v.optional(
        v.intersect([
          FiltersSchema,
          v.pipe(
            v.any(),
            v.description('An optional specification to return a subset of objects.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListResolverDnssecConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
