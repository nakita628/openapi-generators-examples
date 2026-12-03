import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const answerPreCheckoutQueryRouter = t.router({
  postAnswerPreCheckoutQuery: t.procedure
    .input(
      v.object({
        error_message: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required if *ok* is *False*. Error message in human readable form that explains the reason for failure to proceed with the checkout (e.g. "Sorry, somebody just bought the last of our amazing black T-shirts while you were busy filling out your payment details. Please choose a different color or garment!"). Telegram will display this message to the user.',
            ),
          ),
        ),
        ok: v.pipe(
          v.boolean(),
          v.description(
            'Specify *True* if everything is alright (goods are available, etc.) and the bot is ready to proceed with the order. Use *False* if there are any problems.',
          ),
        ),
        pre_checkout_query_id: v.pipe(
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
