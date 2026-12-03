import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ApplicationName: z.string().min(1).max(100).exactOptional(),
      TemplateName: z.string().min(1).max(100).exactOptional(),
      EnvironmentName: z.string().min(4).max(40).exactOptional(),
      SolutionStackName: z.string().exactOptional(),
      PlatformArn: z.string().exactOptional(),
      Options: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(OptionSpecificationSchema),
        )
        .exactOptional(),
      Action: z.literal('DescribeConfigurationOptions'),
      Version: z.literal('2010-12-01'),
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
    z.object({
      Action: z.literal('DescribeConfigurationOptions'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
