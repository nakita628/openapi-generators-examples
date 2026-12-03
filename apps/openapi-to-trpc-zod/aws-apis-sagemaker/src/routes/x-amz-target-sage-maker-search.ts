import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Resource: z.intersection(
          ResourceTypeSchema,
          z.any().meta({ description: 'The name of the SageMaker resource to search for.' }),
        ),
        SearchExpression: z
          .intersection(
            SearchExpressionSchema,
            z
              .any()
              .meta({
                description:
                  'A Boolean conditional statement. Resources must satisfy this condition to be included in search results. You must provide at least one subexpression, filter, or nested filter. The maximum number of recursive <code>SubExpressions</code>, <code>NestedFilters</code>, and <code>Filters</code> that can be included in a <code>SearchExpression</code> object is 50.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ResourcePropertyNameSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the resource property used to sort the <code>SearchResults</code>. The default is <code>LastModifiedTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SearchSortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'How <code>SearchResults</code> are ordered. Valid values are <code>Ascending</code> or <code>Descending</code>. The default is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
