import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ShippingOptionSchema } from '../components'

const t = initTRPC.create()

export const answerShippingQueryRouter = t.router({
  postAnswerShippingQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          error_message: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required if *ok* is False. Error message in human readable form that explains why it is impossible to complete the order (e.g. "Sorry, delivery to your desired address is unavailable\'). Telegram will display this message to the user.',
            }),
          ),
          ok: Schema.Boolean.annotate({
            description:
              'Specify True if delivery to the specified address is possible and False if there are any problems (for example, if delivery to the specified address is not possible)',
          }),
          shipping_options: Schema.optionalKey(
            Schema.Array(ShippingOptionSchema).annotate({
              description:
                'Required if *ok* is True. A JSON-serialized array of available shipping options.',
            }),
          ),
          shipping_query_id: Schema.String.annotate({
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
