import { os } from '@orpc/server'
import * as z from 'zod'
import { ConfigurationPageInfoSchema } from '../components'

export const getWebConfigurationPage = os
  .route({
    method: 'GET',
    path: '/web/ConfigurationPage',
    tags: ['Plugin'],
    summary: 'Gets a dashboard configuration page.',
    successDescription: 'ConfigurationPage returned.',
  })
  .input(z.object({ name: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebConfigurationPages = os
  .route({
    method: 'GET',
    path: '/web/ConfigurationPages',
    tags: ['Plugin'],
    summary: 'Gets the configuration pages.',
    successDescription: 'ConfigurationPages returned.',
  })
  .input(z.object({ enableInMainMenu: z.stringbool().exactOptional() }))
  .output(z.array(ConfigurationPageInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
