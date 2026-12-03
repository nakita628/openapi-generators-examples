import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ModelResponseCustomerAttributeListSchema } from '../components'

const t = initTRPC.create()

export const customerAttributeListJsonRouter = t.router({
  getCustomerAttributeListJson: t.procedure
    .input(
      z.object({
        count: z.int().default(10).exactOptional(),
        page_cursor: z.string().exactOptional(),
        customer_id: z.string(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        params: z.string().default('force_all').exactOptional(),
        exclude: z.string().exactOptional(),
        response_fields: z.string().exactOptional(),
      }),
    )
    .output(ModelResponseCustomerAttributeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
