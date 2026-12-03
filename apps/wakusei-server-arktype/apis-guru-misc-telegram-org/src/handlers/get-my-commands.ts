import { os } from '@orpc/server'
import { type } from 'arktype'
import { BotCommandSchema } from '../components'

export const postGetMyCommands = os
  .route({
    method: 'POST',
    path: '/getMyCommands',
    description:
      "Use this method to get the current list of the bot's commands. Requires no parameters. Returns Array of [BotCommand](https://core.telegram.org/bots/api/#botcommand) on success.",
  })
  .output(type({ ok: 'boolean', result: type(BotCommandSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
