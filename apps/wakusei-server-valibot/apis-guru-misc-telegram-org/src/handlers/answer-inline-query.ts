import { os } from '@orpc/server'
import * as v from 'valibot'
import { InlineQueryResultSchema } from '../components'

export const postAnswerInlineQuery = os
  .route({
    method: 'POST',
    path: '/answerInlineQuery',
    description:
      'Use this method to send answers to an inline query. On success, *True* is returned.  \nNo more than **50** results per query are allowed.',
  })
  .input(
    v.object({
      cache_time: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 300),
        v.description(
          'The maximum amount of time in seconds that the result of the inline query may be cached on the server. Defaults to 300.',
        ),
      ),
      inline_query_id: v.pipe(
        v.string(),
        v.description('Unique identifier for the answered query'),
      ),
      is_personal: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Pass *True*, if results may be cached on the server side only for the user that sent the query. By default, results may be returned to any user who sends the same query',
          ),
        ),
      ),
      next_offset: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Pass the offset that a client should send in the next query with the same text to receive more results. Pass an empty string if there are no more results or if you don't support pagination. Offset length can't exceed 64 bytes.",
          ),
        ),
      ),
      results: v.pipe(
        v.array(InlineQueryResultSchema),
        v.description('A JSON-serialized array of results for the inline query'),
      ),
      switch_pm_parameter: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "[Deep-linking](/bots#deep-linking) parameter for the /start message sent to the bot when user presses the switch button. 1-64 characters, only `A-Z`, `a-z`, `0-9`, `_` and `-` are allowed.  \n\n*Example:* An inline bot that sends YouTube videos can ask the user to connect the bot to their YouTube account to adapt search results accordingly. To do this, it displays a 'Connect your YouTube account' button above the results, or even before showing any. The user presses the button, switches to a private chat with the bot and, in doing so, passes a start parameter that instructs the bot to return an oauth link. Once done, the bot can offer a [*switch\\_inline*](https://core.telegram.org/bots/api/#inlinekeyboardmarkup) button so that the user can easily return to the chat where they wanted to use the bot's inline capabilities.",
          ),
        ),
      ),
      switch_pm_text: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If passed, clients will display a button with specified text that switches the user to a private chat with the bot and sends the bot a start message with the parameter *switch\\_pm\\_parameter*',
          ),
        ),
      ),
    }),
  )
  .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
