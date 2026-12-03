import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionApplyEnvironmentManagedActionRouter = t.router({
  getActionApplyEnvironmentManagedAction: t.procedure
    .input(
      z.object({
        EnvironmentName: z.string().exactOptional(),
        EnvironmentId: z.string().exactOptional(),
        ActionId: z.string(),
        Action: z.literal('ApplyEnvironmentManagedAction'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionApplyEnvironmentManagedAction: t.procedure
    .input(
      z.object({
        Action: z.literal('ApplyEnvironmentManagedAction'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
