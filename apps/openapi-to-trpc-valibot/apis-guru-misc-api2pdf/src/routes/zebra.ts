import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const zebraRouter = t.router({
  getZebra: t.procedure
    .input(
      v.object({
        format: v.string(),
        value: v.string(),
        showlabel: v.optional(v.boolean()),
        height: v.optional(v.pipe(v.number(), v.integer())),
        width: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
