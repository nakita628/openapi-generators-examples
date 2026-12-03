import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
        Filters: z
          .intersection(
            ProductViewFiltersSchema,
            z
              .any()
              .meta({
                description:
                  'The search filters. If no search filters are specified, the output includes all products to which the caller has access.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ProductViewSortBySchema,
            z
              .any()
              .meta({
                description:
                  'The sort field. If no value is specified, the results are not sorted.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'The sort order. If no value is specified, the results are not sorted.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchProductsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
