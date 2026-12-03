import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PricingPageSessionSchema } from '../components'

const t = initTRPC.create()

export const pricingPageSessionsRouter = t.router({
  postPricingPageSessionsCreateForExistingSubscription: t.procedure
    .output(
      z
        .object({
          pricing_page_session: PricingPageSessionSchema.meta({
            description: 'Resource object representing pricing_page_session\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPricingPageSessionsCreateForNewSubscription: t.procedure
    .output(
      z
        .object({
          pricing_page_session: PricingPageSessionSchema.meta({
            description: 'Resource object representing pricing_page_session\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
