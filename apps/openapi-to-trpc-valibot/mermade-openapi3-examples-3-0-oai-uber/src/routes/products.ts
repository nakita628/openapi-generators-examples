import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProductListSchema } from '../components'

const t = initTRPC.create()

export const productsRouter = t.router({
  getProducts: t.procedure
    .input(v.object({ latitude: v.number(), longitude: v.number() }))
    .output(ProductListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
