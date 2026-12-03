import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NetlicensingSchema } from '../components'

const t = initTRPC.create()

export const productRouter = t.router({
  getProduct: t.procedure.output(v.array(NetlicensingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postProduct: t.procedure.output(NetlicensingSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProductProductNumber: t.procedure
    .input(v.object({ productNumber: v.string() }))
    .output(NetlicensingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProductProductNumber: t.procedure
    .input(v.object({ productNumber: v.string() }))
    .output(NetlicensingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProductProductNumber: t.procedure
    .input(v.object({ productNumber: v.string(), forceCascade: v.optional(v.boolean()) }))
    .output(NetlicensingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
