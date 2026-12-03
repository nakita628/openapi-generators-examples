import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { MessageSchema } from '../components'

const t = initTRPC.create()

export const forwardMessageRouter = t.router({
  postForwardMessage: t.procedure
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
                'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
            }),
          ),
          from_chat_id: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate(
            {
              description:
                'Unique identifier for the chat where the original message was sent (or channel username in the format `@channelusername`)',
            },
          ),
          message_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Message identifier in the chat specified in *from\\_chat\\_id*',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ok: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          result: MessageSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
