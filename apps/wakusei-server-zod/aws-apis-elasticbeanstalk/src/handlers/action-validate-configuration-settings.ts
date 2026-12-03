import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ApplicationName: z.string().min(1).max(100),
      TemplateName: z.string().min(1).max(100).exactOptional(),
      EnvironmentName: z.string().min(4).max(40).exactOptional(),
      OptionSettings: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ConfigurationOptionSettingSchema),
      ),
      Action: z.literal('ValidateConfigurationSettings'),
      Version: z.literal('2010-12-01'),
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
    z.object({
      Action: z.literal('ValidateConfigurationSettings'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
