import { os } from '@orpc/server'
import { type } from 'arktype'
import { OptionSpecificationSchema } from '../components'

export const getActionDescribeConfigurationOptions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeConfigurationOptions',
    description:
      'Describes the configuration options that are used in a particular configuration template or environment, or that a specified solution stack defines. The description includes the values the options, their default values, and an indication of the required action on a running environment if an option value is changed.',
    successDescription: 'Success',
  })
  .input(
    type({
      'ApplicationName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'TemplateName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'EnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      'SolutionStackName?': type('string'),
      'PlatformArn?': type('string'),
      'Options?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(OptionSpecificationSchema).array(),
      ),
      Action: type("'DescribeConfigurationOptions'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeConfigurationOptions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeConfigurationOptions',
    description:
      'Describes the configuration options that are used in a particular configuration template or environment, or that a specified solution stack defines. The description includes the values the options, their default values, and an indication of the required action on a running environment if an option value is changed.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeConfigurationOptions'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
