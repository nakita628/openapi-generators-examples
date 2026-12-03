import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const stripeGatewayRouter = t.router({
  getStripeGatewayDeveloperDeveloperIdAccounts: t.procedure
    .input(v.object({ developerId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStripeGatewayDeveloperDeveloperIdAccounts: t.procedure
    .input(v.object({ developerId: v.string(), redirectUrl: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStripeGatewayDeveloperDeveloperIdAccountsStripeId: t.procedure
    .input(v.object({ developerId: v.string(), stripeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStripeGatewayUserUserIdCards: t.procedure.input(v.object({ userId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postStripeGatewayUserUserIdCards: t.procedure
    .input(v.object({ userId: v.string(), token: v.string(), isDefault: v.optional(v.boolean()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStripeGatewayUserUserIdCardsCardId: t.procedure
    .input(
      v.object({
        userId: v.string(),
        cardId: v.string(),
        isDefault: v.optional(v.boolean()),
        address_city: v.optional(v.string()),
        address_country: v.optional(v.string()),
        address_line1: v.optional(v.string()),
        address_line2: v.optional(v.string()),
        address_state: v.optional(v.string()),
        address_zip: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStripeGatewayUserUserIdCardsCardId: t.procedure
    .input(v.object({ userId: v.string(), cardId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
