import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InlineKeyboardMarkupSchema, MessageSchema } from '../components'

const t = initTRPC.create()

export const stopMessageLiveLocationRouter = t.router({
  postStopMessageLiveLocation: t.procedure
    .input(
      v.partial(
        v.object({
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
              'Required if *inline\\_message\\_id* is not specified. Identifier of the message with live location to stop',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
