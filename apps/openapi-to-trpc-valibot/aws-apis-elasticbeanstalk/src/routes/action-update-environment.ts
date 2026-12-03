import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ConfigurationOptionSettingSchema,
  OptionSpecificationSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const ActionUpdateEnvironmentRouter = t.router({
  getActionUpdateEnvironment: t.procedure
    .input(
      v.object({
        ApplicationName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        EnvironmentId: v.optional(v.string()),
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        GroupName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(19))),
        Description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        Tier: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Name: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The name of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>WebServer</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>Worker</code> </p> </li> </ul>',
                    ),
                  ),
                ]),
                Type: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The type of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>Standard</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>SQS/HTTP</code> </p> </li> </ul>',
                    ),
                  ),
                ]),
                Version: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The version of this environment tier. When you don't set a value to it, Elastic Beanstalk uses the latest compatible worker tier version.</p> <note> <p>This member is deprecated. Any specific version that you set may become out of date. We recommend leaving it unspecified.</p> </note>",
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes the properties of an environment tier'),
          ),
        ),
        VersionLabel: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        TemplateName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        SolutionStackName: v.optional(v.string()),
        PlatformArn: v.optional(v.string()),
        OptionSettings: v.optional(v.array(ConfigurationOptionSettingSchema)),
        OptionsToRemove: v.optional(v.array(OptionSpecificationSchema)),
        Action: v.literal('UpdateEnvironment'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateEnvironment: t.procedure
    .input(v.object({ Action: v.literal('UpdateEnvironment'), Version: v.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
