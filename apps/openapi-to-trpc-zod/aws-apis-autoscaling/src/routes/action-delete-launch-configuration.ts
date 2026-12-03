import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteLaunchConfigurationRouter = t.router({
  getActionDeleteLaunchConfiguration: t.procedure
    .input(
      z.object({
        LaunchConfigurationName: z.string().min(1).max(255),
        Action: z.literal('DeleteLaunchConfiguration'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteLaunchConfiguration: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteLaunchConfiguration'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
