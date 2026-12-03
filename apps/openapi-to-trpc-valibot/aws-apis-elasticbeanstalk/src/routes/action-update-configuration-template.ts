import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConfigurationOptionSettingSchema, OptionSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionUpdateConfigurationTemplateRouter = t.router({
  getActionUpdateConfigurationTemplate: t.procedure
    .input(
      v.object({
        ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        TemplateName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        Description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        OptionSettings: v.optional(v.array(ConfigurationOptionSettingSchema)),
        OptionsToRemove: v.optional(v.array(OptionSpecificationSchema)),
        Action: v.literal('UpdateConfigurationTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateConfigurationTemplate: t.procedure
    .input(
      v.object({
        Action: v.literal('UpdateConfigurationTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
