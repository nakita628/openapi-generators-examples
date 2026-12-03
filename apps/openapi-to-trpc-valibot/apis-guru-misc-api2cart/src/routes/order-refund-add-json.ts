import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OrderRefundAddSchema } from '../components'

const t = initTRPC.create()

export const orderRefundAddJsonRouter = t.router({
  postOrderRefundAddJson: t.procedure
    .input(OrderRefundAddSchema)
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ refund_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
