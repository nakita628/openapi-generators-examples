import { os } from '@orpc/server'
import * as z from 'zod'
import { ConfigurationPageInfoSchema, ConfigurationPageTypeSchema } from '../components'

export const getWebConfigurationPage = os
  .route({
    method: 'GET',
    path: '/web/ConfigurationPage',
    tags: ['Dashboard'],
    summary: 'Gets a dashboard configuration page.',
    successDescription: 'ConfigurationPage returned.',
  })
  .input(
    z.object({
      name: z.string().nullable().meta({ description: 'The name of the page.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebConfigurationPages = os
  .route({
    method: 'GET',
    path: '/web/ConfigurationPages',
    tags: ['Dashboard'],
    summary: 'Gets the configuration pages.',
    successDescription: 'ConfigurationPages returned.',
  })
  .input(
    z.object({
      enableInMainMenu: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Whether to enable in the main menu.' }),
        )
        .exactOptional(),
      pageType: ConfigurationPageTypeSchema.exactOptional(),
    }),
  )
  .output(z.array(ConfigurationPageInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
