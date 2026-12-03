import { os } from '@orpc/server'
import * as z from 'zod'
import { BotCommandSchema } from '../components'

export const postGetMyCommands = os
  .route({
    method: 'POST',
    path: '/getMyCommands',
    description:
      "Use this method to get the current list of the bot's commands. Requires no parameters. Returns Array of [BotCommand](https://core.telegram.org/bots/api/#botcommand) on success.",
  })
  .output(z.object({ ok: z.boolean().default(true), result: z.array(BotCommandSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
