import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ResourcePropertyNameSchema,
  ResourceTypeSchema,
  SearchExpressionSchema,
  SearchResponseSchema,
  SearchSortOrderSchema,
} from '../components'

export const postXAmzTargetSageMakerSearch = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.Search',
    description:
      '<p>Finds SageMaker resources that match a search query. Matching resources are returned as a list of <code>SearchRecord</code> objects in the response. You can sort the search results by any resource property in a ascending or descending order.</p> <p>You can query against the following value types: numeric, text, Boolean, and timestamp.</p> <note> <p>The Search API may provide access to otherwise restricted data. See <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/api-permissions-reference.html">Amazon SageMaker API Permissions: Actions, Permissions, and Resources Reference</a> for more information.</p> </note>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
