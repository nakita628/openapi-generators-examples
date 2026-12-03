import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BenchmarksResponseSchema } from '../components'

const t = initTRPC.create()

export const benchmarksRouter = t.router({
  getBenchmarks: t.procedure
    .input(
      z.object({
        hero_id: z.string(),
        bracket: z.int().exactOptional(),
        role: z.enum(['core', 'support']).exactOptional(),
      }),
    )
    .output(BenchmarksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
