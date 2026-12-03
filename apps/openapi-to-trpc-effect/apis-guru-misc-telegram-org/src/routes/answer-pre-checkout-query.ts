import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const answerPreCheckoutQueryRouter = t.router({
  postAnswerPreCheckoutQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          error_message: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required if *ok* is *False*. Error message in human readable form that explains the reason for failure to proceed with the checkout (e.g. "Sorry, somebody just bought the last of our amazing black T-shirts while you were busy filling out your payment details. Please choose a different color or garment!"). Telegram will display this message to the user.',
            }),
          ),
          ok: Schema.Boolean.annotate({
            description:
              'Specify *True* if everything is alright (goods are available, etc.) and the bot is ready to proceed with the order. Use *False* if there are any problems.',
          }),
          pre_checkout_query_id: Schema.String.annotate({
            description: 'Unique identifier for the query to be answered',
          }),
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
