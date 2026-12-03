import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BotCommandSchema } from '../components'

const t = initTRPC.create()

export const setMyCommandsRouter = t.router({
  postSetMyCommands: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
