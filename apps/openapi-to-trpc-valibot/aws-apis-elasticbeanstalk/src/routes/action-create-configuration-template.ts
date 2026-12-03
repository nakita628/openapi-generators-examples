import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        TemplateName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        SolutionStackName: v.optional(v.string()),
        PlatformArn: v.optional(v.string()),
        SourceConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ApplicationName: v.intersect([
                  ApplicationNameSchema,
                  v.pipe(
                    v.any(),
                    v.description('The name of the application associated with the configuration.'),
                  ),
                ]),
                TemplateName: v.intersect([
                  ConfigurationTemplateNameSchema,
                  v.pipe(v.any(), v.description('The name of the configuration template.')),
                ]),
              }),
            ),
            v.description('A specification for an environment configuration.'),
          ),
        ),
        EnvironmentId: v.optional(v.string()),
        Description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        OptionSettings: v.optional(v.array(ConfigurationOptionSettingSchema)),
        Tags: v.optional(v.array(TagSchema)),
        Action: v.literal('CreateConfigurationTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateConfigurationTemplate: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateConfigurationTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
