import { os } from '@orpc/server'
import * as v from 'valibot'
import { TelegrafPluginsSchema } from '../components'

export const getTelegrafPlugins = os
  .route({
    method: 'GET',
    path: '/telegraf/plugins',
    tags: ['Telegraf Plugins'],
    summary: 'List all Telegraf plugins',
    successDescription: 'A list of Telegraf plugins.',
  })
  .input(v.object({ type: v.optional(v.string()) }))
  .output(TelegrafPluginsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
