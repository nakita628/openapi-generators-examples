import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ApplicationName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
      TemplateName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
      EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
      SolutionStackName: v.optional(v.string()),
      PlatformArn: v.optional(v.string()),
      Options: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(OptionSpecificationSchema),
        ),
      ),
      Action: v.literal('DescribeConfigurationOptions'),
      Version: v.literal('2010-12-01'),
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
  .input(
    v.object({
      Action: v.literal('DescribeConfigurationOptions'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
