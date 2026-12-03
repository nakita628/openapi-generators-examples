import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CardProfileListSchema,
  CardProfileSchema,
  CreateACardProfileParametersSchema,
} from '../components'

const t = initTRPC.create()

export const cardProfilesRouter = t.router({
  getCardProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description:
                'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            }),
          ),
          'status.in': Schema.optionalKey(
            Schema.Array(Schema.Literals(['pending', 'rejected', 'active', 'archived'])).annotate({
              description:
                'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CardProfileListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardProfiles: t.procedure
    .input(Schema.toStandardSchemaV1(CreateACardProfileParametersSchema))
    .output(Schema.toStandardSchemaV1(CardProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardProfilesCardProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          card_profile_id: Schema.String.annotate({
            description: 'The identifier of the Card Profile.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CardProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
