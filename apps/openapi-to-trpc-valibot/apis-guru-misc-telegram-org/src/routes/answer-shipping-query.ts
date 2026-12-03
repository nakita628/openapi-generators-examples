import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ShippingOptionSchema } from '../components'

const t = initTRPC.create()

export const answerShippingQueryRouter = t.router({
  postAnswerShippingQuery: t.procedure
    .input(
      v.object({
        error_message: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required if *ok* is False. Error message in human readable form that explains why it is impossible to complete the order (e.g. "Sorry, delivery to your desired address is unavailable\'). Telegram will display this message to the user.',
            ),
          ),
        ),
        ok: v.pipe(
          v.boolean(),
          v.description(
            'Specify True if delivery to the specified address is possible and False if there are any problems (for example, if delivery to the specified address is not possible)',
          ),
        ),
        shipping_options: v.optional(
          v.pipe(
            v.array(ShippingOptionSchema),
            v.description(
              'Required if *ok* is True. A JSON-serialized array of available shipping options.',
            ),
          ),
        ),
        shipping_query_id: v.pipe(
          v.string(),
          v.description('Unique identifier for the query to be answered'),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
