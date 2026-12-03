import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionApplyEnvironmentManagedActionRouter = t.router({
  getActionApplyEnvironmentManagedAction: t.procedure
    .input(
      v.object({
        EnvironmentName: v.optional(v.string()),
        EnvironmentId: v.optional(v.string()),
        ActionId: v.string(),
        Action: v.literal('ApplyEnvironmentManagedAction'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionApplyEnvironmentManagedAction: t.procedure
    .input(
      v.object({
        Action: v.literal('ApplyEnvironmentManagedAction'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
