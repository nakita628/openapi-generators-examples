import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const pinChatMessageRouter = t.router({
  postPinChatMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chat_id: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
            description:
              'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          }),
          disable_notification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Pass *True*, if it is not necessary to send a notification to all chat members about the new pinned message. Notifications are always disabled in channels and private chats.',
            }),
          ),
          message_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Identifier of a message to pin',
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
