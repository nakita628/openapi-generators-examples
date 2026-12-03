import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteLaunchConfigurationRouter = t.router({
  getActionDeleteLaunchConfiguration: t.procedure
    .input(
      v.object({
        LaunchConfigurationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        Action: v.literal('DeleteLaunchConfiguration'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteLaunchConfiguration: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteLaunchConfiguration'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
