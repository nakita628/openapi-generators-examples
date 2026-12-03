import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NetlicensingSchema } from '../components'

const t = initTRPC.create()

export const productmoduleRouter = t.router({
  getProductmodule: t.procedure.output(v.array(NetlicensingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postProductmodule: t.procedure.output(NetlicensingSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProductmoduleProductModuleNumber: t.procedure
    .input(v.object({ productModuleNumber: v.string() }))
    .output(NetlicensingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProductmoduleProductModuleNumber: t.procedure
    .input(v.object({ productModuleNumber: v.string() }))
    .output(NetlicensingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProductmoduleProductModuleNumber: t.procedure
    .input(v.object({ productModuleNumber: v.string(), forceCascade: v.optional(v.boolean()) }))
    .output(NetlicensingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
