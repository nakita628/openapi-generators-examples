import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const productManufacturerAddJsonRouter = t.router({
  postProductManufacturerAddJson: t.procedure
    .input(z.object({ product_id: z.string(), manufacturer: z.string() }))
    .output(
      z.object({
        result: z.object({ manufacturer_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
