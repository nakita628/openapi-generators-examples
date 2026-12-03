import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const stripeGatewayRouter = t.router({
  getStripeGatewayDeveloperDeveloperIdAccounts: t.procedure
    .input(z.object({ developerId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStripeGatewayDeveloperDeveloperIdAccounts: t.procedure
    .input(z.object({ developerId: z.string(), redirectUrl: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStripeGatewayDeveloperDeveloperIdAccountsStripeId: t.procedure
    .input(z.object({ developerId: z.string(), stripeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStripeGatewayUserUserIdCards: t.procedure.input(z.object({ userId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postStripeGatewayUserUserIdCards: t.procedure
    .input(
      z.object({ userId: z.string(), token: z.string(), isDefault: z.boolean().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStripeGatewayUserUserIdCardsCardId: t.procedure
    .input(
      z.object({
        userId: z.string(),
        cardId: z.string(),
        isDefault: z.boolean().exactOptional(),
        address_city: z.string().exactOptional(),
        address_country: z.string().exactOptional(),
        address_line1: z.string().exactOptional(),
        address_line2: z.string().exactOptional(),
        address_state: z.string().exactOptional(),
        address_zip: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStripeGatewayUserUserIdCardsCardId: t.procedure
    .input(z.object({ userId: z.string(), cardId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
