import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ModelResponseCustomerGroupListSchema } from '../components'

const t = initTRPC.create()

export const customerGroupListJsonRouter = t.router({
  getCustomerGroupListJson: t.procedure
    .input(
      z.object({
        page_cursor: z.string().exactOptional(),
        start: z.int().default(0).exactOptional(),
        count: z.int().default(10).exactOptional(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        group_ids: z.string().exactOptional(),
        params: z.string().default('id,name,additional_fields').exactOptional(),
        exclude: z.string().exactOptional(),
        response_fields: z.string().exactOptional(),
      }),
    )
    .output(ModelResponseCustomerGroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
