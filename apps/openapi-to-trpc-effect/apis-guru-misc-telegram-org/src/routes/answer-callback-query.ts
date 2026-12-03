import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const answerCallbackQueryRouter = t.router({
  postAnswerCallbackQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cache_time: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description:
                'The maximum amount of time in seconds that the result of the callback query may be cached client-side. Telegram apps will support caching starting in version 3.14. Defaults to 0.',
            }),
          callback_query_id: Schema.String.annotate({
            description: 'Unique identifier for the query to be answered',
          }),
          show_alert: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If *true*, an alert will be shown by the client instead of a notification at the top of the chat screen. Defaults to *false*.',
          }),
          text: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Text of the notification. If not specified, nothing will be shown to the user, 0-200 characters',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "URL that will be opened by the user's client. If you have created a [Game](https://core.telegram.org/bots/api/#game) and accepted the conditions via [@Botfather](https://t.me/botfather), specify the URL that opens your game — note that this will only work if the query comes from a [*callback\\_game*](https://core.telegram.org/bots/api/#inlinekeyboardbutton) button.  \n\nOtherwise, you may use links like `t.me/your_bot?start=XXXX` that open your bot with a parameter.",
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
