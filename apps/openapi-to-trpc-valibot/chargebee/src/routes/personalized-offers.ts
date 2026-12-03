import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BrandSchema, PersonalizedOfferSchema } from '../components'

const t = initTRPC.create()

export const personalizedOffersRouter = t.router({
  postPersonalizedOffers: t.procedure
    .output(
      v.pipe(
        v.object({
          personalized_offers: v.pipe(
            v.array(
              v.pipe(
                PersonalizedOfferSchema,
                v.description('Resource object representing personalized_offer'),
              ),
            ),
            v.description(
              'List of best offers to be shown to the customer. Currently this will always return one personalized offer. This will be empty if no best offers are found.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
          brand: v.optional(
            v.pipe(BrandSchema, v.description('Resource object representing brand\n')),
          ),
          expires_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The timestamp until which the offer remains active. After this time, you must retrieve the offer again via the List Personalised Offers API to get the latest.\n',
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
