import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConfigurationOptionSettingSchema } from '../components'

const t = initTRPC.create()

export const ActionValidateConfigurationSettingsRouter = t.router({
  getActionValidateConfigurationSettings: t.procedure
    .input(
      z.object({
        ApplicationName: z.string().min(1).max(100),
        TemplateName: z.string().min(1).max(100).exactOptional(),
        EnvironmentName: z.string().min(4).max(40).exactOptional(),
        OptionSettings: z.array(ConfigurationOptionSettingSchema),
        Action: z.literal('ValidateConfigurationSettings'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionValidateConfigurationSettings: t.procedure
    .input(
      z.object({
        Action: z.literal('ValidateConfigurationSettings'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
