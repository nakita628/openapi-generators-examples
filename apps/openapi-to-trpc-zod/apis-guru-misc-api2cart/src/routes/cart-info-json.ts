import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CartSchema } from '../components'

const t = initTRPC.create()

export const cartInfoJsonRouter = t.router({
  getCartInfoJson: t.procedure
    .input(
      z.object({
        params: z.string().default('store_name,store_url,db_prefix').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: CartSchema.exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
