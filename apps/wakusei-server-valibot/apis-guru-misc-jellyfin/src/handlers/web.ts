import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      name: v.optional(v.pipe(v.nullable(v.string()), v.description('The name of the page.'))),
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
    v.object({
      enableInMainMenu: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Whether to enable in the main menu.'),
        ),
      ),
      pageType: v.optional(ConfigurationPageTypeSchema),
    }),
  )
  .output(v.array(ConfigurationPageInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
