import { os } from '@orpc/server'
import { type } from 'arktype'
import { BotCommandSchema } from '../components'

export const postSetMyCommands = os
  .route({
    method: 'POST',
    path: '/setMyCommands',
    description:
      "Use this method to change the list of the bot's commands. Returns *True* on success.",
  })
  .input(
    type({
      commands: type(BotCommandSchema)
        .array()
        .describe(
          "A JSON-serialized list of bot commands to be set as the list of the bot's commands. At most 100 commands can be specified.",
        ),
    }),
  )
  .output(type({ ok: 'boolean', result: 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
