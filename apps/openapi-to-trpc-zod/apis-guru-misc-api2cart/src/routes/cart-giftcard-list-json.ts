import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ModelResponseCartGiftCardListSchema } from '../components'

const t = initTRPC.create()

export const cartGiftcardListJsonRouter = t.router({
  getCartGiftcardListJson: t.procedure
    .input(
      z.object({
        page_cursor: z.string().exactOptional(),
        start: z.int().default(0).exactOptional(),
        count: z.int().default(10).exactOptional(),
        store_id: z.string().exactOptional(),
        params: z.string().default('id,code,name').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
      }),
    )
    .output(ModelResponseCartGiftCardListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
