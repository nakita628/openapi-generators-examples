import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      TemplateName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      Description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      OptionSettings: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ConfigurationOptionSettingSchema),
        ),
      ),
      OptionsToRemove: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(OptionSpecificationSchema),
        ),
      ),
      Action: v.literal('UpdateConfigurationTemplate'),
      Version: v.literal('2010-12-01'),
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
    v.object({
      Action: v.literal('UpdateConfigurationTemplate'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
