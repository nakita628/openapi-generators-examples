import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteConfigurationTemplateRouter = t.router({
  getActionDeleteConfigurationTemplate: t.procedure
    .input(
      z.object({
        ApplicationName: z.string().min(1).max(100),
        TemplateName: z.string().min(1).max(100),
        Action: z.literal('DeleteConfigurationTemplate'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteConfigurationTemplate: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteConfigurationTemplate'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
