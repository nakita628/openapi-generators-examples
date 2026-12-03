import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ForceReplySchema,
  InlineKeyboardMarkupSchema,
  MessageEntitySchema,
  MessageSchema,
  ReplyKeyboardMarkupSchema,
  ReplyKeyboardRemoveSchema,
} from '../components'

const t = initTRPC.create()

export const sendPollRouter = t.router({
  postSendPoll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_sending_without_reply: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
            }),
          ),
          allows_multiple_answers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'True, if the poll allows multiple answers, ignored for polls in quiz mode, defaults to *False*',
            }),
          ),
          chat_id: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
            description:
              'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          }),
          close_date: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Point in time (Unix timestamp) when the poll will be automatically closed. Must be at least 5 and no more than 600 seconds in the future. Can't be used together with *open\\_period*.",
            }),
          ),
          correct_option_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                '0-based identifier of the correct answer option, required for polls in quiz mode',
            }),
          ),
          disable_notification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
            }),
          ),
          explanation: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Text that is shown when a user chooses an incorrect answer or taps on the lamp icon in a quiz-style poll, 0-200 characters with at most 2 line feeds after entities parsing',
            }),
          ),
          explanation_entities: Schema.optionalKey(
            Schema.Array(MessageEntitySchema).annotate({
              description:
                'List of special entities that appear in the poll explanation, which can be specified instead of *parse\\_mode*',
            }),
          ),
          explanation_parse_mode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Mode for parsing entities in the explanation. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
            }),
          ),
          is_anonymous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'True, if the poll needs to be anonymous, defaults to *True*',
            }),
          ),
          is_closed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Pass *True*, if the poll needs to be immediately closed. This can be useful for poll preview.',
            }),
          ),
          open_period: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Amount of time in seconds the poll will be active after creation, 5-600. Can't be used together with *close\\_date*.",
            }),
          ),
          options: Schema.Array(Schema.String).annotate({
            description:
              'A JSON-serialized list of answer options, 2-10 strings 1-100 characters each',
          }),
          question: Schema.String.annotate({ description: 'Poll question, 1-300 characters' }),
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
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Poll type, “quiz” or “regular”, defaults to “regular”',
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
