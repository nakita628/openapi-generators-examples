import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ApplicationNameSchema,
  ConfigurationOptionSettingSchema,
  ConfigurationTemplateNameSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateConfigurationTemplateRouter = t.router({
  getActionCreateConfigurationTemplate: t.procedure
    .input(
      z.object({
        ApplicationName: z.string().min(1).max(100),
        TemplateName: z.string().min(1).max(100),
        SolutionStackName: z.string().exactOptional(),
        PlatformArn: z.string().exactOptional(),
        SourceConfiguration: z
          .object({
            ApplicationName: z
              .intersection(
                ApplicationNameSchema,
                z
                  .any()
                  .meta({
                    description: 'The name of the application associated with the configuration.',
                  }),
              )
              .exactOptional(),
            TemplateName: z
              .intersection(
                ConfigurationTemplateNameSchema,
                z.any().meta({ description: 'The name of the configuration template.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'A specification for an environment configuration.' })
          .exactOptional(),
        EnvironmentId: z.string().exactOptional(),
        Description: z.string().max(200).exactOptional(),
        OptionSettings: z.array(ConfigurationOptionSettingSchema).exactOptional(),
        Tags: z.array(TagSchema).exactOptional(),
        Action: z.literal('CreateConfigurationTemplate'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateConfigurationTemplate: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateConfigurationTemplate'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
