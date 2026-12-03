import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionRestartAppServerRouter = t.router({
  getActionRestartAppServer: t.procedure
    .input(
      v.object({
        EnvironmentId: v.optional(v.string()),
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        Action: v.literal('RestartAppServer'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestartAppServer: t.procedure
    .input(v.object({ Action: v.literal('RestartAppServer'), Version: v.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
