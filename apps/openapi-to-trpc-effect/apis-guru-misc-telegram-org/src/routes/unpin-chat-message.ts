import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const unpinChatMessageRouter = t.router({
  postUnpinChatMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chat_id: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
            description:
              'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          }),
          message_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Identifier of a message to unpin. If not specified, the most recent pinned message (by sending date) will be unpinned.',
            }),
          ),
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
