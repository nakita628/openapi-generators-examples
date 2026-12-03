import { os } from '@orpc/server'
import * as v from 'valibot'
import { BotCommandSchema } from '../components'

export const postSetMyCommands = os
  .route({
    method: 'POST',
    path: '/setMyCommands',
    description:
      "Use this method to change the list of the bot's commands. Returns *True* on success.",
  })
  .input(
    v.object({
      commands: v.pipe(
        v.array(BotCommandSchema),
        v.description(
          "A JSON-serialized list of bot commands to be set as the list of the bot's commands. At most 100 commands can be specified.",
        ),
      ),
    }),
  )
  .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
