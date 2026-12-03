import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'PageSize?': type('string'),
      'PageToken?': type('string'),
      'AcceptLanguage?': type(AcceptLanguageSchema).and(
        type('unknown').describe(
          '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        ),
      ),
      'Filters?': type(ProductViewFiltersSchema).and(
        type('unknown').describe(
          'The search filters. If no search filters are specified, the output includes all products to which the caller has access.',
        ),
      ),
      'SortBy?': type(ProductViewSortBySchema).and(
        type('unknown').describe(
          'The sort field. If no value is specified, the results are not sorted.',
        ),
      ),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe(
          'The sort order. If no value is specified, the results are not sorted.',
        ),
      ),
    }),
  )
  .output(SearchProductsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
