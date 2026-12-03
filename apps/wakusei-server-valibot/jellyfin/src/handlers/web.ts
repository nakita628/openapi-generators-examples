import { os } from '@orpc/server'
import * as v from 'valibot'
import { ConfigurationPageInfoSchema } from '../components'

export const getWebConfigurationPage = os
  .route({
    method: 'GET',
    path: '/web/ConfigurationPage',
    tags: ['Plugin'],
    summary: 'Gets a dashboard configuration page.',
    successDescription: 'ConfigurationPage returned.',
  })
  .input(v.object({ name: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebConfigurationPages = os
  .route({
    method: 'GET',
    path: '/web/ConfigurationPages',
    tags: ['Plugin'],
    summary: 'Gets the configuration pages.',
    successDescription: 'ConfigurationPages returned.',
  })
  .input(
    v.object({
      enableInMainMenu: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(ConfigurationPageInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
