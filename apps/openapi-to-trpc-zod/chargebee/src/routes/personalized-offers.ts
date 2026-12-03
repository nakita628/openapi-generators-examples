import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BrandSchema, PersonalizedOfferSchema } from '../components'

const t = initTRPC.create()

export const personalizedOffersRouter = t.router({
  postPersonalizedOffers: t.procedure
    .output(
      z
        .object({
          personalized_offers: z
            .array(
              PersonalizedOfferSchema.meta({
                description: 'Resource object representing personalized_offer',
              }),
            )
            .meta({
              description:
                'List of best offers to be shown to the customer. Currently this will always return one personalized offer. This will be empty if no best offers are found.\n',
              examples: [null],
            }),
          brand: BrandSchema.meta({
            description: 'Resource object representing brand\n',
          }).exactOptional(),
          expires_at: z
            .int()
            .meta({
              description:
                'The timestamp until which the offer remains active. After this time, you must retrieve the offer again via the List Personalised Offers API to get the latest.\n',
              examples: [null],
              deprecated: false,
            }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
