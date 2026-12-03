import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PricingPageSessionSchema } from '../components'

const t = initTRPC.create()

export const pricingPageSessionsRouter = t.router({
  postPricingPageSessionsCreateForExistingSubscription: t.procedure
    .output(
      v.pipe(
        v.object({
          pricing_page_session: v.pipe(
            PricingPageSessionSchema,
            v.description('Resource object representing pricing_page_session\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPricingPageSessionsCreateForNewSubscription: t.procedure
    .output(
      v.pipe(
        v.object({
          pricing_page_session: v.pipe(
            PricingPageSessionSchema,
            v.description('Resource object representing pricing_page_session\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
