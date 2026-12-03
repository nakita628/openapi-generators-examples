import { os } from '@orpc/server'
import * as v from 'valibot'
import { ConfigurationOptionSettingSchema } from '../components'

export const getActionValidateConfigurationSettings = os
  .route({
    method: 'GET',
    path: '/#Action=ValidateConfigurationSettings',
    description:
      '<p>Takes a set of configuration settings and either a configuration template or environment, and determines whether those values are valid.</p> <p>This action returns a list of messages indicating any errors or warnings associated with the selection of option values.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      TemplateName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
      EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
      OptionSettings: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ConfigurationOptionSettingSchema),
      ),
      Action: v.literal('ValidateConfigurationSettings'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionValidateConfigurationSettings = os
  .route({
    method: 'POST',
    path: '/#Action=ValidateConfigurationSettings',
    description:
      '<p>Takes a set of configuration settings and either a configuration template or environment, and determines whether those values are valid.</p> <p>This action returns a list of messages indicating any errors or warnings associated with the selection of option values.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('ValidateConfigurationSettings'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
