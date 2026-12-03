import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const customerGroupAddJsonRouter = t.router({
  postCustomerGroupAddJson: t.procedure
    .input(
      z.object({
        name: z.string(),
        store_id: z.string().exactOptional(),
        stores_ids: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({}).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
