import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConfigurationOptionSettingSchema, OptionSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionUpdateConfigurationTemplateRouter = t.router({
  getActionUpdateConfigurationTemplate: t.procedure
    .input(
      z.object({
        ApplicationName: z.string().min(1).max(100),
        TemplateName: z.string().min(1).max(100),
        Description: z.string().max(200).exactOptional(),
        OptionSettings: z.array(ConfigurationOptionSettingSchema).exactOptional(),
        OptionsToRemove: z.array(OptionSpecificationSchema).exactOptional(),
        Action: z.literal('UpdateConfigurationTemplate'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateConfigurationTemplate: t.procedure
    .input(
      z.object({
        Action: z.literal('UpdateConfigurationTemplate'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
