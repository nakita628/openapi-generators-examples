import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NetlicensingSchema } from '../components'

const t = initTRPC.create()

export const productRouter = t.router({
  getProduct: t.procedure.output(z.array(NetlicensingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postProduct: t.procedure.output(NetlicensingSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProductProductNumber: t.procedure
    .input(z.object({ productNumber: z.string() }))
    .output(NetlicensingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProductProductNumber: t.procedure
    .input(z.object({ productNumber: z.string() }))
    .output(NetlicensingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProductProductNumber: t.procedure
    .input(z.object({ productNumber: z.string(), forceCascade: z.boolean().exactOptional() }))
    .output(NetlicensingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
