import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OrderSchema } from '../components'

const t = initTRPC.create()

export const orderInfoJsonRouter = t.router({
  getOrderInfoJson: t.procedure
    .input(
      z.object({
        order_id: z.string().exactOptional(),
        id: z.string().exactOptional(),
        params: z
          .string()
          .default('order_id,customer,totals,address,items,bundles,status')
          .exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        enable_cache: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: OrderSchema.exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
