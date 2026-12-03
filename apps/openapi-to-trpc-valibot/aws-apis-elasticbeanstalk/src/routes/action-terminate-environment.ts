import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionTerminateEnvironmentRouter = t.router({
  getActionTerminateEnvironment: t.procedure
    .input(
      v.object({
        EnvironmentId: v.optional(v.string()),
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        TerminateResources: v.optional(v.boolean()),
        ForceTerminate: v.optional(v.boolean()),
        Action: v.literal('TerminateEnvironment'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTerminateEnvironment: t.procedure
    .input(
      v.object({ Action: v.literal('TerminateEnvironment'), Version: v.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
