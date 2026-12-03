import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        allow_sending_without_reply: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
            ),
          ),
        ),
        allows_multiple_answers: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'True, if the poll allows multiple answers, ignored for polls in quiz mode, defaults to *False*',
            ),
          ),
        ),
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          ),
        ),
        close_date: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "Point in time (Unix timestamp) when the poll will be automatically closed. Must be at least 5 and no more than 600 seconds in the future. Can't be used together with *open\\_period*.",
            ),
          ),
        ),
        correct_option_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              '0-based identifier of the correct answer option, required for polls in quiz mode',
            ),
          ),
        ),
        disable_notification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
            ),
          ),
        ),
        explanation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Text that is shown when a user chooses an incorrect answer or taps on the lamp icon in a quiz-style poll, 0-200 characters with at most 2 line feeds after entities parsing',
            ),
          ),
        ),
        explanation_entities: v.optional(
          v.pipe(
            v.array(MessageEntitySchema),
            v.description(
              'List of special entities that appear in the poll explanation, which can be specified instead of *parse\\_mode*',
            ),
          ),
        ),
        explanation_parse_mode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Mode for parsing entities in the explanation. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
            ),
          ),
        ),
        is_anonymous: v.optional(
          v.pipe(
            v.boolean(),
            v.description('True, if the poll needs to be anonymous, defaults to *True*'),
          ),
        ),
        is_closed: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Pass *True*, if the poll needs to be immediately closed. This can be useful for poll preview.',
            ),
          ),
        ),
        open_period: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "Amount of time in seconds the poll will be active after creation, 5-600. Can't be used together with *close\\_date*.",
            ),
          ),
        ),
        options: v.pipe(
          v.array(v.string()),
          v.description(
            'A JSON-serialized list of answer options, 2-10 strings 1-100 characters each',
          ),
        ),
        question: v.pipe(v.string(), v.description('Poll question, 1-300 characters')),
        reply_markup: v.optional(
          v.pipe(
            v.union([
              InlineKeyboardMarkupSchema,
              ReplyKeyboardMarkupSchema,
              ReplyKeyboardRemoveSchema,
              ForceReplySchema,
            ]),
            v.description(
              'Additional interface options. A JSON-serialized object for an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating), [custom reply keyboard](https://core.telegram.org/bots#keyboards), instructions to remove reply keyboard or to force a reply from the user.',
            ),
          ),
        ),
        reply_to_message_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('If the message is a reply, ID of the original message'),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description('Poll type, “quiz” or “regular”, defaults to “regular”'),
          ),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: MessageSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
