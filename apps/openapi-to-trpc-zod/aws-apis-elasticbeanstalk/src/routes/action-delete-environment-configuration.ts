import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteEnvironmentConfigurationRouter = t.router({
  getActionDeleteEnvironmentConfiguration: t.procedure
    .input(
      z.object({
        ApplicationName: z.string().min(1).max(100),
        EnvironmentName: z.string().min(4).max(40),
        Action: z.literal('DeleteEnvironmentConfiguration'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteEnvironmentConfiguration: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteEnvironmentConfiguration'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
