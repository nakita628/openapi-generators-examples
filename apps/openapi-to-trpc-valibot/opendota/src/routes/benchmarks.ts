import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BenchmarksResponseSchema } from '../components'

const t = initTRPC.create()

export const benchmarksRouter = t.router({
  getBenchmarks: t.procedure
    .input(
      v.object({
        hero_id: v.string(),
        bracket: v.optional(v.pipe(v.number(), v.integer())),
        role: v.optional(v.picklist(['core', 'support'])),
      }),
    )
    .output(BenchmarksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
