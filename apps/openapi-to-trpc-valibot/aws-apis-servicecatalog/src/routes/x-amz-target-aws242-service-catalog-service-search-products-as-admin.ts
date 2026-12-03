import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AcceptLanguageSchema,
  IdSchema,
  ProductSourceSchema,
  ProductViewFiltersSchema,
  ProductViewSortBySchema,
  SearchProductsAsAdminOutputSchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceSearchProductsAsAdminRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceSearchProductsAsAdmin: t.procedure
    .input(
      v.partial(
        v.object({
          PageSize: v.string(),
          PageToken: v.string(),
          AcceptLanguage: v.intersect([
            AcceptLanguageSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
              ),
            ),
          ]),
          PortfolioId: v.intersect([
            IdSchema,
            v.pipe(v.any(), v.description('The portfolio identifier.')),
          ]),
          Filters: v.intersect([
            ProductViewFiltersSchema,
            v.pipe(
              v.any(),
              v.description(
                'The search filters. If no search filters are specified, the output includes all products to which the administrator has access.',
              ),
            ),
          ]),
          SortBy: v.intersect([
            ProductViewSortBySchema,
            v.pipe(
              v.any(),
              v.description(
                'The sort field. If no value is specified, the results are not sorted.',
              ),
            ),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(
              v.any(),
              v.description(
                'The sort order. If no value is specified, the results are not sorted.',
              ),
            ),
          ]),
          ProductSource: v.intersect([
            ProductSourceSchema,
            v.pipe(v.any(), v.description('Access level of the source of the product.')),
          ]),
        }),
      ),
    )
    .output(SearchProductsAsAdminOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
