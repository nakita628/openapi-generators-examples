import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PagedListingRecommendationCollectionSchema } from '../components'

const t = initTRPC.create()

export const findRouter = t.router({
  postFind: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
          listingIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A comma-separated list of listing IDs for which you want Promoted Listings ad configuration information. Currently, this method accepts only listingId values from the Trading API. Max: 500 listing IDs',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedListingRecommendationCollectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
