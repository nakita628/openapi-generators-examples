import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InlineKeyboardMarkupSchema, MessageEntitySchema, MessageSchema } from '../components'

const t = initTRPC.create()

export const editMessageTextRouter = t.router({
  postEditMessageText: t.procedure
    .input(
      v.object({
        chat_id: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.string()]),
            v.description(
              'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
            ),
          ),
        ),
        disable_web_page_preview: v.optional(
          v.pipe(v.boolean(), v.description('Disables link previews for links in this message')),
        ),
        entities: v.optional(
          v.pipe(
            v.array(MessageEntitySchema),
            v.description(
              'List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
            ),
          ),
        ),
        inline_message_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
            ),
          ),
        ),
        message_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
            ),
          ),
        ),
        parse_mode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
            ),
          ),
        ),
        reply_markup: v.optional(InlineKeyboardMarkupSchema),
        text: v.pipe(
          v.string(),
          v.description('New text of the message, 1-4096 characters after entities parsing'),
        ),
      }),
    )
    .output(
      v.object({
        ok: v.optional(v.boolean(), true),
        result: v.union([MessageSchema, v.optional(v.boolean(), true)]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
