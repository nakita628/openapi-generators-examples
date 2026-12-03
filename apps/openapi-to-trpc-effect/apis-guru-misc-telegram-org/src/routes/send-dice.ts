import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ForceReplySchema,
  InlineKeyboardMarkupSchema,
  MessageSchema,
  ReplyKeyboardMarkupSchema,
  ReplyKeyboardRemoveSchema,
} from '../components'

const t = initTRPC.create()

export const sendDiceRouter = t.router({
  postSendDice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_sending_without_reply: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
            }),
          ),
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
          emoji: Schema.Literals(['🎲', '🎯', '🏀', '⚽', '🎰'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('🎲')))
            .annotate({
              description:
                'Emoji on which the dice throw animation is based. Currently, must be one of “<img alt="🎲" src="//telegram.org/img/emoji/40/F09F8EB2.png" height="20" width="20" />”, “<img alt="🎯" src="//telegram.org/img/emoji/40/F09F8EAF.png" height="20" width="20" />”, “<img alt="🏀" src="//telegram.org/img/emoji/40/F09F8F80.png" height="20" width="20" />”, “<img alt="⚽" src="//telegram.org/img/emoji/40/E29ABD.png" height="20" width="20" />”, or “<img alt="🎰" src="//telegram.org/img/emoji/40/F09F8EB0.png" height="20" width="20" />”. Dice can have values 1-6 for “<img alt="🎲" src="//telegram.org/img/emoji/40/F09F8EB2.png" height="20" width="20" />” and “<img alt="🎯" src="//telegram.org/img/emoji/40/F09F8EAF.png" height="20" width="20" />”, values 1-5 for “<img alt="🏀" src="//telegram.org/img/emoji/40/F09F8F80.png" height="20" width="20" />” and “<img alt="⚽" src="//telegram.org/img/emoji/40/E29ABD.png" height="20" width="20" />”, and values 1-64 for “<img alt="🎰" src="//telegram.org/img/emoji/40/F09F8EB0.png" height="20" width="20" />”. Defaults to “<img alt="🎲" src="//telegram.org/img/emoji/40/F09F8EB2.png" height="20" width="20" />”',
            }),
          reply_markup: Schema.optionalKey(
            Schema.Union([
              InlineKeyboardMarkupSchema,
              ReplyKeyboardMarkupSchema,
              ReplyKeyboardRemoveSchema,
              ForceReplySchema,
            ]).annotate({
              description:
                'Additional interface options. A JSON-serialized object for an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating), [custom reply keyboard](https://core.telegram.org/bots#keyboards), instructions to remove reply keyboard or to force a reply from the user.',
            }),
          ),
          reply_to_message_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'If the message is a reply, ID of the original message',
            }),
          ),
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
