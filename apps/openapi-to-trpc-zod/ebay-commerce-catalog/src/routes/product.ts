import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProductSchema } from '../components'

const t = initTRPC.create()

export const productRouter = t.router({
  getProductEpid: t.procedure
    .input(z.object({ epid: z.string() }))
    .output(ProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
