import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AcceptLanguageSchema,
  ProductViewFiltersSchema,
  ProductViewSortBySchema,
  SearchProductsOutputSchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceSearchProductsRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceSearchProducts: t.procedure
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
          Filters: v.intersect([
            ProductViewFiltersSchema,
            v.pipe(
              v.any(),
              v.description(
                'The search filters. If no search filters are specified, the output includes all products to which the caller has access.',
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
        }),
      ),
    )
    .output(SearchProductsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
