import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { BotCommandSchema } from '../components'

const t = initTRPC.create()

export const setMyCommandsRouter = t.router({
  postSetMyCommands: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commands: Schema.Array(BotCommandSchema).annotate({
            description:
              "A JSON-serialized list of bot commands to be set as the list of the bot's commands. At most 100 commands can be specified.",
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ok: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          result: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
