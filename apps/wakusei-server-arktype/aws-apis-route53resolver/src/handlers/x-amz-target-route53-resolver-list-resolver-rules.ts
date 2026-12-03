import { os } from '@orpc/server'
import { type } from 'arktype'
import { FiltersSchema, ListResolverRulesResponseSchema } from '../components'

export const postXAmzTargetRoute53ResolverListResolverRules = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Resolver.ListResolverRules',
    description:
      'Lists the Resolver rules that were created using the current Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filters?': type(FiltersSchema).and(
        type('unknown').describe(
          '<p>An optional specification to return a subset of Resolver rules, such as all Resolver rules that are associated with the same Resolver endpoint.</p> <note> <p>If you submit a second or subsequent <code>ListResolverRules</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
        ),
      ),
    }),
  )
  .output(ListResolverRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
