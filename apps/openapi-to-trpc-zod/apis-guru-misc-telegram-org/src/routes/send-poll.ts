import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        allow_sending_without_reply: z
          .boolean()
          .meta({
            description:
              'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
          })
          .exactOptional(),
        allows_multiple_answers: z
          .boolean()
          .meta({
            description:
              'True, if the poll allows multiple answers, ignored for polls in quiz mode, defaults to *False*',
          })
          .exactOptional(),
        chat_id: z
          .union([z.int(), z.string()])
          .meta({
            description:
              'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          }),
        close_date: z
          .int()
          .meta({
            description:
              "Point in time (Unix timestamp) when the poll will be automatically closed. Must be at least 5 and no more than 600 seconds in the future. Can't be used together with *open\\_period*.",
          })
          .exactOptional(),
        correct_option_id: z
          .int()
          .meta({
            description:
              '0-based identifier of the correct answer option, required for polls in quiz mode',
          })
          .exactOptional(),
        disable_notification: z
          .boolean()
          .meta({
            description:
              'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
          })
          .exactOptional(),
        explanation: z
          .string()
          .meta({
            description:
              'Text that is shown when a user chooses an incorrect answer or taps on the lamp icon in a quiz-style poll, 0-200 characters with at most 2 line feeds after entities parsing',
          })
          .exactOptional(),
        explanation_entities: z
          .array(MessageEntitySchema)
          .meta({
            description:
              'List of special entities that appear in the poll explanation, which can be specified instead of *parse\\_mode*',
          })
          .exactOptional(),
        explanation_parse_mode: z
          .string()
          .meta({
            description:
              'Mode for parsing entities in the explanation. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
          })
          .exactOptional(),
        is_anonymous: z
          .boolean()
          .meta({ description: 'True, if the poll needs to be anonymous, defaults to *True*' })
          .exactOptional(),
        is_closed: z
          .boolean()
          .meta({
            description:
              'Pass *True*, if the poll needs to be immediately closed. This can be useful for poll preview.',
          })
          .exactOptional(),
        open_period: z
          .int()
          .meta({
            description:
              "Amount of time in seconds the poll will be active after creation, 5-600. Can't be used together with *close\\_date*.",
          })
          .exactOptional(),
        options: z
          .array(z.string())
          .meta({
            description:
              'A JSON-serialized list of answer options, 2-10 strings 1-100 characters each',
          }),
        question: z.string().meta({ description: 'Poll question, 1-300 characters' }),
        reply_markup: z
          .union([
            InlineKeyboardMarkupSchema,
            ReplyKeyboardMarkupSchema,
            ReplyKeyboardRemoveSchema,
            ForceReplySchema,
          ])
          .meta({
            description:
              'Additional interface options. A JSON-serialized object for an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating), [custom reply keyboard](https://core.telegram.org/bots#keyboards), instructions to remove reply keyboard or to force a reply from the user.',
          })
          .exactOptional(),
        reply_to_message_id: z
          .int()
          .meta({ description: 'If the message is a reply, ID of the original message' })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'Poll type, “quiz” or “regular”, defaults to “regular”' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ok: z.boolean().default(true), result: MessageSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
