import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OrderRefundAddSchema } from '../components'

const t = initTRPC.create()

export const orderRefundAddJsonRouter = t.router({
  postOrderRefundAddJson: t.procedure
    .input(OrderRefundAddSchema)
    .output(
      z.object({
        result: z.object({ refund_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
