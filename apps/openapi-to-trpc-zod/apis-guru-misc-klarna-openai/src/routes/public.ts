import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProductResponseSchema } from '../components'

const t = initTRPC.create()

export const publicRouter = t.router({
  getPublicOpenaiV0Products: t.procedure
    .input(
      z.object({ q: z.string(), size: z.int().exactOptional(), budget: z.int().exactOptional() }),
    )
    .output(ProductResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
