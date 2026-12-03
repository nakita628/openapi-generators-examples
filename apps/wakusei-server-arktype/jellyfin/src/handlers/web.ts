import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConfigurationPageInfoSchema } from '../components'

export const getWebConfigurationPage = os
  .route({
    method: 'GET',
    path: '/web/ConfigurationPage',
    tags: ['Plugin'],
    summary: 'Gets a dashboard configuration page.',
    successDescription: 'ConfigurationPage returned.',
  })
  .input(type({ 'name?': type('string') }))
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
    type({
      'enableInMainMenu?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(ConfigurationPageInfoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
