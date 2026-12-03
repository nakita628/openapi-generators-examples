import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AcceptLanguageSchema,
  ProductViewFiltersSchema,
  ProductViewSortBySchema,
  SearchProductsOutputSchema,
  SortOrderSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceSearchProducts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts',
    description: 'Gets information about the products to which the caller has access.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      PageSize: v.optional(v.string()),
      PageToken: v.optional(v.string()),
      AcceptLanguage: v.optional(
        v.intersect([
          AcceptLanguageSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
            ),
          ),
        ]),
      ),
      Filters: v.optional(
        v.intersect([
          ProductViewFiltersSchema,
          v.pipe(
            v.any(),
            v.description(
              'The search filters. If no search filters are specified, the output includes all products to which the caller has access.',
            ),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          ProductViewSortBySchema,
          v.pipe(
            v.any(),
            v.description('The sort field. If no value is specified, the results are not sorted.'),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(
            v.any(),
            v.description('The sort order. If no value is specified, the results are not sorted.'),
          ),
        ]),
      ),
    }),
  )
  .output(SearchProductsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
