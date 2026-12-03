import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const categoryUpdateJsonRouter = t.router({
  putCategoryUpdateJson: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        stores_ids: z.string().default('0').exactOptional(),
        avail: z.boolean().exactOptional(),
        sort_order: z.int().exactOptional(),
        modified_time: z.string().exactOptional(),
        description: z.string().exactOptional(),
        meta_title: z.string().exactOptional(),
        meta_description: z.string().exactOptional(),
        meta_keywords: z.string().exactOptional(),
        seo_url: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
