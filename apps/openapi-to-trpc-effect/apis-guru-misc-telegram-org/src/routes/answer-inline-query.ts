import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { InlineQueryResultSchema } from '../components'

const t = initTRPC.create()

export const answerInlineQueryRouter = t.router({
  postAnswerInlineQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cache_time: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(300)))
            .annotate({
              description:
                'The maximum amount of time in seconds that the result of the inline query may be cached on the server. Defaults to 300.',
            }),
          inline_query_id: Schema.String.annotate({
            description: 'Unique identifier for the answered query',
          }),
          is_personal: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Pass *True*, if results may be cached on the server side only for the user that sent the query. By default, results may be returned to any user who sends the same query',
            }),
          ),
          next_offset: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Pass the offset that a client should send in the next query with the same text to receive more results. Pass an empty string if there are no more results or if you don't support pagination. Offset length can't exceed 64 bytes.",
            }),
          ),
          results: Schema.Array(InlineQueryResultSchema).annotate({
            description: 'A JSON-serialized array of results for the inline query',
          }),
          switch_pm_parameter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "[Deep-linking](/bots#deep-linking) parameter for the /start message sent to the bot when user presses the switch button. 1-64 characters, only `A-Z`, `a-z`, `0-9`, `_` and `-` are allowed.  \n\n*Example:* An inline bot that sends YouTube videos can ask the user to connect the bot to their YouTube account to adapt search results accordingly. To do this, it displays a 'Connect your YouTube account' button above the results, or even before showing any. The user presses the button, switches to a private chat with the bot and, in doing so, passes a start parameter that instructs the bot to return an oauth link. Once done, the bot can offer a [*switch\\_inline*](https://core.telegram.org/bots/api/#inlinekeyboardmarkup) button so that the user can easily return to the chat where they wanted to use the bot's inline capabilities.",
            }),
          ),
          switch_pm_text: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If passed, clients will display a button with specified text that switches the user to a private chat with the bot and sends the bot a start message with the parameter *switch\\_pm\\_parameter*',
            }),
          ),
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
