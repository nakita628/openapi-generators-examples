import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProductListSchema } from '../components'

const t = initTRPC.create()

export const productsRouter = t.router({
  getProducts: t.procedure
    .input(z.object({ latitude: z.number(), longitude: z.number() }))
    .output(ProductListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
