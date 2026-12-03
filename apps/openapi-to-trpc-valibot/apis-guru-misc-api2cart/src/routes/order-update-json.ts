import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const orderUpdateJsonRouter = t.router({
  putOrderUpdateJson: t.procedure
    .input(
      v.object({
        order_id: v.string(),
        store_id: v.optional(v.string()),
        order_status: v.optional(v.string()),
        comment: v.optional(v.string()),
        admin_comment: v.optional(v.string()),
        admin_private_comment: v.optional(v.string()),
        date_modified: v.optional(v.string()),
        date_finished: v.optional(v.string()),
        financial_status: v.optional(v.string()),
        fulfillment_status: v.optional(v.string()),
        order_payment_method: v.optional(v.string()),
        send_notifications: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
