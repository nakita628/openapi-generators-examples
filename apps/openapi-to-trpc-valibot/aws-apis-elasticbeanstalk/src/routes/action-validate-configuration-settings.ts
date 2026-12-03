import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConfigurationOptionSettingSchema } from '../components'

const t = initTRPC.create()

export const ActionValidateConfigurationSettingsRouter = t.router({
  getActionValidateConfigurationSettings: t.procedure
    .input(
      v.object({
        ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        TemplateName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        OptionSettings: v.array(ConfigurationOptionSettingSchema),
        Action: v.literal('ValidateConfigurationSettings'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionValidateConfigurationSettings: t.procedure
    .input(
      v.object({
        Action: v.literal('ValidateConfigurationSettings'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
