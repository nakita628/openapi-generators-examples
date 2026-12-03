import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OrderAddSchema } from '../components'

const t = initTRPC.create()

export const orderAddJsonRouter = t.router({
  postOrderAddJson: t.procedure
    .input(OrderAddSchema)
    .output(
      z.object({
        result: z.object({ order_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
