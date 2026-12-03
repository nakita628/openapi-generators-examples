import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PagedListingRecommendationCollectionSchema } from '../components'

const t = initTRPC.create()

export const findRouter = t.router({
  postFind: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.string(),
          limit: v.string(),
          offset: v.string(),
          listingIds: v.pipe(
            v.array(v.string()),
            v.description(
              'A comma-separated list of listing IDs for which you want Promoted Listings ad configuration information. Currently, this method accepts only listingId values from the Trading API. Max: 500 listing IDs',
            ),
          ),
        }),
      ),
    )
    .output(PagedListingRecommendationCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
