import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ModelResponseCustomerListSchema } from '../components'

const t = initTRPC.create()

export const customerListJsonRouter = t.router({
  getCustomerListJson: t.procedure
    .input(
      z.object({
        page_cursor: z.string().exactOptional(),
        start: z.int().default(0).exactOptional(),
        count: z.int().default(10).exactOptional(),
        created_from: z.string().exactOptional(),
        created_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        params: z.string().default('id,email,first_name,last_name').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        customer_list_id: z.string().exactOptional(),
        avail: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(ModelResponseCustomerListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
