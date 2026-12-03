import { os } from '@orpc/server'
import * as v from 'valibot'
import { BotCommandSchema } from '../components'

export const postGetMyCommands = os
  .route({
    method: 'POST',
    path: '/getMyCommands',
    description:
      "Use this method to get the current list of the bot's commands. Requires no parameters. Returns Array of [BotCommand](https://core.telegram.org/bots/api/#botcommand) on success.",
  })
  .output(v.object({ ok: v.optional(v.boolean(), true), result: v.array(BotCommandSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
