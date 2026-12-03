import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProductResponseSchema } from '../components'

const t = initTRPC.create()

export const publicRouter = t.router({
  getPublicOpenaiV0Products: t.procedure
    .input(
      v.object({
        q: v.string(),
        size: v.optional(v.pipe(v.number(), v.integer())),
        budget: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ProductResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
