import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PagedListingRecommendationCollectionSchema } from '../components'

const t = initTRPC.create()

export const findRouter = t.router({
  postFind: t.procedure
    .input(
      z.object({
        filter: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        listingIds: z
          .array(z.string())
          .meta({
            description:
              'A comma-separated list of listing IDs for which you want Promoted Listings ad configuration information. Currently, this method accepts only listingId values from the Trading API. Max: 500 listing IDs',
          })
          .exactOptional(),
      }),
    )
    .output(PagedListingRecommendationCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
