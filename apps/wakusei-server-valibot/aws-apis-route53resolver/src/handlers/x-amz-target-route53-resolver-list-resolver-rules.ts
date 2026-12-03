import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filters: v.optional(
        v.intersect([
          FiltersSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An optional specification to return a subset of Resolver rules, such as all Resolver rules that are associated with the same Resolver endpoint.</p> <note> <p>If you submit a second or subsequent <code>ListResolverRules</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListResolverRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
