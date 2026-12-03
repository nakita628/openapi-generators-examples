import { os } from '@orpc/server'
import * as z from 'zod'
import { BotCommandSchema } from '../components'

export const postSetMyCommands = os
  .route({
    method: 'POST',
    path: '/setMyCommands',
    description:
      "Use this method to change the list of the bot's commands. Returns *True* on success.",
  })
  .input(
    z.object({
      commands: z
        .array(BotCommandSchema)
        .meta({
          description:
            "A JSON-serialized list of bot commands to be set as the list of the bot's commands. At most 100 commands can be specified.",
        }),
    }),
  )
  .output(z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
