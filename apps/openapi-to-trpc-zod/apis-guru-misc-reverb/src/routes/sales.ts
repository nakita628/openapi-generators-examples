import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const salesRouter = t.router({
  getSalesReverb: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSalesSeller: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSalesSaleIdListings: t.procedure.input(z.object({ sale_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSalesSaleIdListings: t.procedure.input(z.object({ sale_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSalesSlug: t.procedure.input(z.object({ slug: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
