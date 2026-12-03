import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ResourcePropertyNameSchema,
  ResourceTypeSchema,
  SearchExpressionSchema,
  SearchResponseSchema,
  SearchSortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerSearchRouter = t.router({
  postXAmzTargetSageMakerSearch: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Resource: v.intersect([
          ResourceTypeSchema,
          v.pipe(v.any(), v.description('The name of the SageMaker resource to search for.')),
        ]),
        SearchExpression: v.optional(
          v.intersect([
            SearchExpressionSchema,
            v.pipe(
              v.any(),
              v.description(
                'A Boolean conditional statement. Resources must satisfy this condition to be included in search results. You must provide at least one subexpression, filter, or nested filter. The maximum number of recursive <code>SubExpressions</code>, <code>NestedFilters</code>, and <code>Filters</code> that can be included in a <code>SearchExpression</code> object is 50.',
              ),
            ),
          ]),
        ),
        SortBy: v.optional(
          v.intersect([
            ResourcePropertyNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'The name of the resource property used to sort the <code>SearchResults</code>. The default is <code>LastModifiedTime</code>.',
              ),
            ),
          ]),
        ),
        SortOrder: v.optional(
          v.intersect([
            SearchSortOrderSchema,
            v.pipe(
              v.any(),
              v.description(
                'How <code>SearchResults</code> are ordered. Valid values are <code>Ascending</code> or <code>Descending</code>. The default is <code>Descending</code>.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(SearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
