import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      PageSize: z.string().exactOptional(),
      PageToken: z.string().exactOptional(),
      AcceptLanguage: z
        .intersection(
          AcceptLanguageSchema,
          z
            .any()
            .meta({
              description:
                '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
            }),
        )
        .exactOptional(),
      PortfolioId: z
        .intersection(IdSchema, z.any().meta({ description: 'The portfolio identifier.' }))
        .exactOptional(),
      Filters: z
        .intersection(
          ProductViewFiltersSchema,
          z
            .any()
            .meta({
              description:
                'The search filters. If no search filters are specified, the output includes all products to which the administrator has access.',
            }),
        )
        .exactOptional(),
      SortBy: z
        .intersection(
          ProductViewSortBySchema,
          z
            .any()
            .meta({
              description: 'The sort field. If no value is specified, the results are not sorted.',
            }),
        )
        .exactOptional(),
      SortOrder: z
        .intersection(
          SortOrderSchema,
          z
            .any()
            .meta({
              description: 'The sort order. If no value is specified, the results are not sorted.',
            }),
        )
        .exactOptional(),
      ProductSource: z
        .intersection(
          ProductSourceSchema,
          z.any().meta({ description: 'Access level of the source of the product.' }),
        )
        .exactOptional(),
    }),
  )
  .output(SearchProductsAsAdminOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
