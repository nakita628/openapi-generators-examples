import { os } from '@orpc/server'
import * as z from 'zod'
import { TelegrafPluginsSchema } from '../components'

export const getTelegrafPlugins = os
  .route({
    method: 'GET',
    path: '/telegraf/plugins',
    tags: ['Telegraf Plugins'],
    summary: 'List all Telegraf plugins',
    successDescription: 'A list of Telegraf plugins.',
  })
  .input(z.object({ type: z.string().exactOptional() }))
  .output(TelegrafPluginsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
