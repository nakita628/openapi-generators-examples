import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MarketplaceNoteSchema } from '../components'

const t = initTRPC.create()

export const privateauctionRouter = t.router({
  postPrivateauctionPrivateAuctionIdUpdateproposal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          privateAuctionId: Schema.String,
          externalDealId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The externalDealId of the deal to be updated.',
            }),
          ),
          note: Schema.optionalKey(
            MarketplaceNoteSchema.annotate({ description: 'Optional note to be added.' }),
          ),
          proposalRevisionNumber: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The current revision number of the proposal to be updated.',
            }),
          ),
          updateAction: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The proposed action on the private auction proposal.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
