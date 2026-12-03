import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const stripeGatewayRouter = t.router({
  getStripeGatewayDeveloperDeveloperIdAccounts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ developerId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStripeGatewayDeveloperDeveloperIdAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ developerId: Schema.String, redirectUrl: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStripeGatewayDeveloperDeveloperIdAccountsStripeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ developerId: Schema.String, stripeId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStripeGatewayUserUserIdCards: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStripeGatewayUserUserIdCards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          token: Schema.String,
          isDefault: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStripeGatewayUserUserIdCardsCardId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          cardId: Schema.String,
          isDefault: Schema.optionalKey(Schema.Boolean),
          address_city: Schema.optionalKey(Schema.String),
          address_country: Schema.optionalKey(Schema.String),
          address_line1: Schema.optionalKey(Schema.String),
          address_line2: Schema.optionalKey(Schema.String),
          address_state: Schema.optionalKey(Schema.String),
          address_zip: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStripeGatewayUserUserIdCardsCardId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, cardId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
