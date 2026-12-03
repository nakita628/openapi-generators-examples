import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const categoryAddJsonRouter = t.router({
  postCategoryAddJson: t.procedure
    .input(
      z.object({
        name: z.string(),
        parent_id: z.string().exactOptional(),
        stores_ids: z.string().default('0').exactOptional(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        avail: z.boolean().default(true).exactOptional(),
        sort_order: z.int().default(0).exactOptional(),
        created_time: z.string().exactOptional(),
        modified_time: z.string().exactOptional(),
        description: z.string().exactOptional(),
        meta_title: z.string().exactOptional(),
        meta_description: z.string().exactOptional(),
        meta_keywords: z.string().exactOptional(),
        seo_url: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ category_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
