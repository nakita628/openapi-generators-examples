import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteConfigurationTemplateRouter = t.router({
  getActionDeleteConfigurationTemplate: t.procedure
    .input(
      v.object({
        ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        TemplateName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        Action: v.literal('DeleteConfigurationTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteConfigurationTemplate: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteConfigurationTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
