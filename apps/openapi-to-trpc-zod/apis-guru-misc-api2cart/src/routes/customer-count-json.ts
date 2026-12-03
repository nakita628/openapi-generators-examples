import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const customerCountJsonRouter = t.router({
  getCustomerCountJson: t.procedure
    .input(
      z.object({
        group_id: z.string().exactOptional(),
        created_from: z.string().exactOptional(),
        created_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        customer_list_id: z.string().exactOptional(),
        avail: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ customers_count: z.int().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
