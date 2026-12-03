import { os } from '@orpc/server'
import * as z from 'zod'
import { ConfigurationOptionSettingSchema, OptionSpecificationSchema } from '../components'

export const getActionUpdateConfigurationTemplate = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateConfigurationTemplate',
    description:
      '<p>Updates the specified configuration template to have the specified properties or configuration option values.</p> <note> <p>If a property (for example, <code>ApplicationName</code>) is not provided, its value remains unchanged. To clear such properties, specify an empty string.</p> </note> <p>Related Topics</p> <ul> <li> <p> <a>DescribeConfigurationOptions</a> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ApplicationName: z.string().min(1).max(100),
      TemplateName: z.string().min(1).max(100),
      Description: z.string().max(200).exactOptional(),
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
      Action: z.literal('UpdateConfigurationTemplate'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateConfigurationTemplate = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateConfigurationTemplate',
    description:
      '<p>Updates the specified configuration template to have the specified properties or configuration option values.</p> <note> <p>If a property (for example, <code>ApplicationName</code>) is not provided, its value remains unchanged. To clear such properties, specify an empty string.</p> </note> <p>Related Topics</p> <ul> <li> <p> <a>DescribeConfigurationOptions</a> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('UpdateConfigurationTemplate'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
