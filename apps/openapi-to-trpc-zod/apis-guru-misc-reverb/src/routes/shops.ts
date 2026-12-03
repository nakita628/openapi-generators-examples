import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const shopsRouter = t.router({
  getShopsIdStorefronts: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShopsShopIdShippingProfiles: t.procedure.input(z.object({ shop_id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShopsSlug: t.procedure
    .input(z.object({ slug: z.string(), include_listing_count: z.boolean().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShopsSlugFeedback: t.procedure.input(z.object({ slug: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShopsSlugFeedbackBuyer: t.procedure.input(z.object({ slug: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShopsSlugFeedbackSeller: t.procedure.input(z.object({ slug: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
