import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      ApplicationName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      TemplateName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'SolutionStackName?': type('string'),
      'PlatformArn?': type('string'),
      'SourceConfiguration?': type({
        'ApplicationName?': type(ApplicationNameSchema).and(
          type('unknown').describe(
            'The name of the application associated with the configuration.',
          ),
        ),
        'TemplateName?': type(ConfigurationTemplateNameSchema).and(
          type('unknown').describe('The name of the configuration template.'),
        ),
      }).describe('A specification for an environment configuration.'),
      'EnvironmentId?': type('string'),
      'Description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'OptionSettings?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ConfigurationOptionSettingSchema).array(),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TagSchema).array(),
      ),
      Action: type("'CreateConfigurationTemplate'"),
      Version: type("'2010-12-01'"),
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
  .input(type({ Action: type("'CreateConfigurationTemplate'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
