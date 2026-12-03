import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteEnvironmentConfigurationRouter = t.router({
  getActionDeleteEnvironmentConfiguration: t.procedure
    .input(
      v.object({
        ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        EnvironmentName: v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40)),
        Action: v.literal('DeleteEnvironmentConfiguration'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteEnvironmentConfiguration: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteEnvironmentConfiguration'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
