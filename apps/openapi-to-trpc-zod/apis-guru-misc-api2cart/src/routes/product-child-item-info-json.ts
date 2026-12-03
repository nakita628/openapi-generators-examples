import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ChildSchema } from '../components'

const t = initTRPC.create()

export const productChildItemInfoJsonRouter = t.router({
  getProductChildItemInfoJson: t.procedure
    .input(
      z.object({
        params: z.string().default('force_all').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        product_id: z.string(),
        id: z.string(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        currency_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: ChildSchema.exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
