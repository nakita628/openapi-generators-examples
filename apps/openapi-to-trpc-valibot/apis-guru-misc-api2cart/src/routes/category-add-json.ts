import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const categoryAddJsonRouter = t.router({
  postCategoryAddJson: t.procedure
    .input(
      v.object({
        name: v.string(),
        parent_id: v.optional(v.string()),
        stores_ids: v.optional(v.string(), '0'),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        avail: v.optional(v.boolean(), true),
        sort_order: v.optional(v.pipe(v.number(), v.integer()), 0),
        created_time: v.optional(v.string()),
        modified_time: v.optional(v.string()),
        description: v.optional(v.string()),
        meta_title: v.optional(v.string()),
        meta_description: v.optional(v.string()),
        meta_keywords: v.optional(v.string()),
        seo_url: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ category_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
