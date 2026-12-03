import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ModelResponseCategoryListSchema } from '../components'

const t = initTRPC.create()

export const categoryListJsonRouter = t.router({
  getCategoryListJson: t.procedure
    .input(
      z.object({
        start: z.int().default(0).exactOptional(),
        count: z.int().default(10).exactOptional(),
        page_cursor: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        params: z.string().default('id,parent_id,name,description').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        created_from: z.string().exactOptional(),
        created_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        avail: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(ModelResponseCategoryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
