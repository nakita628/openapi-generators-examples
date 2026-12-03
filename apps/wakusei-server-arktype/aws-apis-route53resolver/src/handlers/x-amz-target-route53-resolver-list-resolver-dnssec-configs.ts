import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filters?': type(FiltersSchema).and(
        type('unknown').describe('An optional specification to return a subset of objects.'),
      ),
    }),
  )
  .output(ListResolverDnssecConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
