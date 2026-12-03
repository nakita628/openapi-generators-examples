import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeEnvironmentManagedActionsRouter = t.router({
  getActionDescribeEnvironmentManagedActions: t.procedure
    .input(
      z.object({
        EnvironmentName: z.string().exactOptional(),
        EnvironmentId: z.string().exactOptional(),
        Status: z.enum(['Scheduled', 'Pending', 'Running', 'Unknown']).exactOptional(),
        Action: z.literal('DescribeEnvironmentManagedActions'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeEnvironmentManagedActions: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeEnvironmentManagedActions'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
