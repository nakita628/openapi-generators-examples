import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConfigurationPageInfoSchema, ConfigurationPageTypeSchema } from '../components'

export const getWebConfigurationPage = os
  .route({
    method: 'GET',
    path: '/web/ConfigurationPage',
    tags: ['Dashboard'],
    summary: 'Gets a dashboard configuration page.',
    successDescription: 'ConfigurationPage returned.',
  })
  .input(type({ 'name?': type('string | null').describe('The name of the page.') }))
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
    type({
      'enableInMainMenu?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Whether to enable in the main menu.'),
      ),
      'pageType?': ConfigurationPageTypeSchema,
    }),
  )
  .output(type(ConfigurationPageInfoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
