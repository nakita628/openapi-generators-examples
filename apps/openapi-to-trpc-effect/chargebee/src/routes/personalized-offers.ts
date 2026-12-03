import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BrandSchema, PersonalizedOfferSchema } from '../components'

const t = initTRPC.create()

export const personalizedOffersRouter = t.router({
  postPersonalizedOffers: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          personalized_offers: Schema.Array(
            PersonalizedOfferSchema.annotate({
              description: 'Resource object representing personalized_offer',
            }),
          ).annotate({
            description:
              'List of best offers to be shown to the customer. Currently this will always return one personalized offer. This will be empty if no best offers are found.\n',
            jsonSchemaExamples: [null],
          }),
          brand: Schema.optionalKey(
            BrandSchema.annotate({ description: 'Resource object representing brand\n' }),
          ),
          expires_at: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The timestamp until which the offer remains active. After this time, you must retrieve the offer again via the List Personalised Offers API to get the latest.\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
