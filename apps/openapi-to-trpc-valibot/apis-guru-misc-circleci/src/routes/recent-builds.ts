import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BuildsSchema } from '../components'

const t = initTRPC.create()

export const recentBuildsRouter = t.router({
  getRecentBuilds: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 30),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .output(BuildsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
