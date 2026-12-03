import { os } from '@orpc/server'
import * as v from 'valibot'
import { InlineKeyboardMarkupSchema, MessageEntitySchema, MessageSchema } from '../components'

export const postEditMessageCaption = os
  .route({
    method: 'POST',
    path: '/editMessageCaption',
    description:
      'Use this method to edit captions of messages. On success, if the edited message is not an inline message, the edited [Message](https://core.telegram.org/bots/api/#message) is returned, otherwise *True* is returned.',
  })
  .input(
    v.partial(
      v.object({
        caption: v.pipe(
          v.string(),
          v.description('New caption of the message, 0-1024 characters after entities parsing'),
        ),
        caption_entities: v.pipe(
          v.array(MessageEntitySchema),
          v.description(
            'List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
          ),
        ),
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          ),
        ),
        inline_message_id: v.pipe(
          v.string(),
          v.description(
            'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
          ),
        ),
        message_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
          ),
        ),
        parse_mode: v.pipe(
          v.string(),
          v.description(
            'Mode for parsing entities in the message caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
          ),
        ),
        reply_markup: InlineKeyboardMarkupSchema,
      }),
    ),
  )
  .output(
    v.object({
      ok: v.optional(v.boolean(), true),
      result: v.union([MessageSchema, v.optional(v.boolean(), true)]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
