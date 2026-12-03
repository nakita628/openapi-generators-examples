import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OrderSchema } from '../components'

const t = initTRPC.create()

export const orderFindJsonRouter = t.router({
  getOrderFindJson: t.procedure
    .input(
      z.object({
        customer_id: z.string().exactOptional(),
        customer_email: z.string().exactOptional(),
        order_status: z.string().exactOptional(),
        start: z.int().default(0).exactOptional(),
        count: z.int().default(10).exactOptional(),
        params: z
          .string()
          .default('order_id,customer,totals,address,items,bundles,status')
          .exactOptional(),
        exclude: z.string().exactOptional(),
        created_to: z.string().exactOptional(),
        created_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        financial_status: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ order: z.array(OrderSchema).exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
