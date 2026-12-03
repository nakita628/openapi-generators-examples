import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ShippingOptionSchema } from '../components'

const t = initTRPC.create()

export const answerShippingQueryRouter = t.router({
  postAnswerShippingQuery: t.procedure
    .input(
      z.object({
        error_message: z
          .string()
          .meta({
            description:
              'Required if *ok* is False. Error message in human readable form that explains why it is impossible to complete the order (e.g. "Sorry, delivery to your desired address is unavailable\'). Telegram will display this message to the user.',
          })
          .exactOptional(),
        ok: z
          .boolean()
          .meta({
            description:
              'Specify True if delivery to the specified address is possible and False if there are any problems (for example, if delivery to the specified address is not possible)',
          }),
        shipping_options: z
          .array(ShippingOptionSchema)
          .meta({
            description:
              'Required if *ok* is True. A JSON-serialized array of available shipping options.',
          })
          .exactOptional(),
        shipping_query_id: z
          .string()
          .meta({ description: 'Unique identifier for the query to be answered' }),
      }),
    )
    .output(z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
