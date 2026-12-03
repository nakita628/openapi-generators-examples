import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ApplicationNameSchema,
  ConfigurationOptionSettingSchema,
  ConfigurationTemplateNameSchema,
  TagSchema,
} from '../components'

export const getActionCreateConfigurationTemplate = os
  .route({
    method: 'GET',
    path: '/#Action=CreateConfigurationTemplate',
    description:
      "<p>Creates an AWS Elastic Beanstalk configuration template, associated with a specific Elastic Beanstalk application. You define application configuration settings in a configuration template. You can then use the configuration template to deploy different versions of the application with the same configuration settings.</p> <p>Templates aren't associated with any environment. The <code>EnvironmentName</code> response element is always <code>null</code>.</p> <p>Related Topics</p> <ul> <li> <p> <a>DescribeConfigurationOptions</a> </p> </li> <li> <p> <a>DescribeConfigurationSettings</a> </p> </li> <li> <p> <a>ListAvailableSolutionStacks</a> </p> </li> </ul>",
    successDescription: 'Success',
  })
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
      OptionSettings: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ConfigurationOptionSettingSchema),
        )
        .exactOptional(),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagSchema),
        )
        .exactOptional(),
      Action: z.literal('CreateConfigurationTemplate'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateConfigurationTemplate = os
  .route({
    method: 'POST',
    path: '/#Action=CreateConfigurationTemplate',
    description:
      "<p>Creates an AWS Elastic Beanstalk configuration template, associated with a specific Elastic Beanstalk application. You define application configuration settings in a configuration template. You can then use the configuration template to deploy different versions of the application with the same configuration settings.</p> <p>Templates aren't associated with any environment. The <code>EnvironmentName</code> response element is always <code>null</code>.</p> <p>Related Topics</p> <ul> <li> <p> <a>DescribeConfigurationOptions</a> </p> </li> <li> <p> <a>DescribeConfigurationSettings</a> </p> </li> <li> <p> <a>ListAvailableSolutionStacks</a> </p> </li> </ul>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('CreateConfigurationTemplate'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
