import { os } from '@orpc/server'
import { type } from 'arktype'
import { FiltersSchema, ListResolverRuleAssociationsResponseSchema } from '../components'

export const postXAmzTargetRoute53ResolverListResolverRuleAssociations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.ListResolverRuleAssociations',
    description:
      'Lists the associations that were created between Resolver rules and VPCs using the current Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filters?': type(FiltersSchema).and(
        type('unknown').describe(
          '<p>An optional specification to return a subset of Resolver rules, such as Resolver rules that are associated with the same VPC ID.</p> <note> <p>If you submit a second or subsequent <code>ListResolverRuleAssociations</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
        ),
      ),
    }),
  )
  .output(ListResolverRuleAssociationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
