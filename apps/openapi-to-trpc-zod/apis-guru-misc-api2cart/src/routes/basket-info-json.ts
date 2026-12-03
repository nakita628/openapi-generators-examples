import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BasketSchema } from '../components'

const t = initTRPC.create()

export const basketInfoJsonRouter = t.router({
  getBasketInfoJson: t.procedure
    .input(
      z.object({
        id: z.string(),
        store_id: z.string().exactOptional(),
        params: z.string().default('force_all').exactOptional(),
        exclude: z.string().exactOptional(),
        response_fields: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: BasketSchema.exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
