import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConfigurationOptionSettingSchema,
  OptionSpecificationSchema,
  StringSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateEnvironmentRouter = t.router({
  getActionCreateEnvironment: t.procedure
    .input(
      z.object({
        ApplicationName: z.string().min(1).max(100),
        EnvironmentName: z.string().min(4).max(40).exactOptional(),
        GroupName: z.string().min(1).max(19).exactOptional(),
        Description: z.string().max(200).exactOptional(),
        CNAMEPrefix: z.string().min(4).max(63).exactOptional(),
        Tier: z
          .object({
            Name: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The name of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>WebServer</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>Worker</code> </p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            Type: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The type of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>Standard</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>SQS/HTTP</code> </p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            Version: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>The version of this environment tier. When you don't set a value to it, Elastic Beanstalk uses the latest compatible worker tier version.</p> <note> <p>This member is deprecated. Any specific version that you set may become out of date. We recommend leaving it unspecified.</p> </note>",
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the properties of an environment tier' })
          .exactOptional(),
        Tags: z.array(TagSchema).exactOptional(),
        VersionLabel: z.string().min(1).max(100).exactOptional(),
        TemplateName: z.string().min(1).max(100).exactOptional(),
        SolutionStackName: z.string().exactOptional(),
        PlatformArn: z.string().exactOptional(),
        OptionSettings: z.array(ConfigurationOptionSettingSchema).exactOptional(),
        OptionsToRemove: z.array(OptionSpecificationSchema).exactOptional(),
        OperationsRole: z.string().min(1).max(256).exactOptional(),
        Action: z.literal('CreateEnvironment'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateEnvironment: t.procedure
    .input(z.object({ Action: z.literal('CreateEnvironment'), Version: z.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
