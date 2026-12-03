import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AcceptLanguageSchema,
  IdSchema,
  ProductSourceSchema,
  ProductViewFiltersSchema,
  ProductViewSortBySchema,
  SearchProductsAsAdminOutputSchema,
  SortOrderSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceSearchProductsAsAdmin = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin',
    description: 'Gets information about the products for the specified portfolio or all products.',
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
      'PortfolioId?': type(IdSchema).and(type('unknown').describe('The portfolio identifier.')),
      'Filters?': type(ProductViewFiltersSchema).and(
        type('unknown').describe(
          'The search filters. If no search filters are specified, the output includes all products to which the administrator has access.',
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
      'ProductSource?': type(ProductSourceSchema).and(
        type('unknown').describe('Access level of the source of the product.'),
      ),
    }),
  )
  .output(SearchProductsAsAdminOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
