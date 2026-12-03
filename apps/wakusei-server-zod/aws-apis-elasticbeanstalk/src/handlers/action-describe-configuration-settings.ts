import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeConfigurationSettings = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeConfigurationSettings',
    description:
      '<p>Returns a description of the settings for the specified configuration set, that is, either a configuration template or the configuration set associated with a running environment.</p> <p>When describing the settings for the configuration set associated with a running environment, it is possible to receive two sets of setting descriptions. One is the deployed configuration set, and the other is a draft configuration of an environment that is either in the process of deployment or that failed to deploy.</p> <p>Related Topics</p> <ul> <li> <p> <a>DeleteEnvironmentConfiguration</a> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ApplicationName: z.string().min(1).max(100),
      TemplateName: z.string().min(1).max(100).exactOptional(),
      EnvironmentName: z.string().min(4).max(40).exactOptional(),
      Action: z.literal('DescribeConfigurationSettings'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeConfigurationSettings = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeConfigurationSettings',
    description:
      '<p>Returns a description of the settings for the specified configuration set, that is, either a configuration template or the configuration set associated with a running environment.</p> <p>When describing the settings for the configuration set associated with a running environment, it is possible to receive two sets of setting descriptions. One is the deployed configuration set, and the other is a draft configuration of an environment that is either in the process of deployment or that failed to deploy.</p> <p>Related Topics</p> <ul> <li> <p> <a>DeleteEnvironmentConfiguration</a> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DescribeConfigurationSettings'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
