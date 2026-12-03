import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const minKeepAliveVersionRouter = t.router({
  getMinKeepAliveVersion: t.procedure
    .output(
      v.object({
        worker: v.pipe(v.string(), v.description('minimum version for normal workers')),
        agent: v.pipe(v.string(), v.description('minimum version for agent workers')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
