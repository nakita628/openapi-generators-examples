import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProductSchema } from '../components'

const t = initTRPC.create()

export const productRouter = t.router({
  getProductEpid: t.procedure
    .input(v.object({ epid: v.string() }))
    .output(ProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
