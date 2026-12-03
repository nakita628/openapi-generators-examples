import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BotCommandSchema } from '../components'

const t = initTRPC.create()

export const setMyCommandsRouter = t.router({
  postSetMyCommands: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
