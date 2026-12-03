import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ConfigurationOptionSettingSchema,
  OptionSpecificationSchema,
  StringSchema,
} from '../components'

export const getActionUpdateEnvironment = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateEnvironment',
    description:
      '<p>Updates the environment description, deploys a new application version, updates the configuration settings to an entirely new configuration template, or updates select configuration option values in the running environment.</p> <p> Attempting to update both the release and configuration is not allowed and AWS Elastic Beanstalk returns an <code>InvalidParameterCombination</code> error. </p> <p> When updating the configuration settings to a new template or individual settings, a draft configuration is created and <a>DescribeConfigurationSettings</a> for this environment returns two setting descriptions with different <code>DeploymentStatus</code> values. </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ApplicationName: z.string().min(1).max(100).exactOptional(),
      EnvironmentId: z.string().exactOptional(),
      EnvironmentName: z.string().min(4).max(40).exactOptional(),
      GroupName: z.string().min(1).max(19).exactOptional(),
      Description: z.string().max(200).exactOptional(),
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
      VersionLabel: z.string().min(1).max(100).exactOptional(),
      TemplateName: z.string().min(1).max(100).exactOptional(),
      SolutionStackName: z.string().exactOptional(),
      PlatformArn: z.string().exactOptional(),
      OptionSettings: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ConfigurationOptionSettingSchema),
        )
        .exactOptional(),
      OptionsToRemove: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(OptionSpecificationSchema),
        )
        .exactOptional(),
      Action: z.literal('UpdateEnvironment'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateEnvironment = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateEnvironment',
    description:
      '<p>Updates the environment description, deploys a new application version, updates the configuration settings to an entirely new configuration template, or updates select configuration option values in the running environment.</p> <p> Attempting to update both the release and configuration is not allowed and AWS Elastic Beanstalk returns an <code>InvalidParameterCombination</code> error. </p> <p> When updating the configuration settings to a new template or individual settings, a draft configuration is created and <a>DescribeConfigurationSettings</a> for this environment returns two setting descriptions with different <code>DeploymentStatus</code> values. </p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('UpdateEnvironment'), Version: z.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
