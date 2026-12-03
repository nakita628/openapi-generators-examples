import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ModelResponseCategoryListSchema } from '../components'

const t = initTRPC.create()

export const categoryListJsonRouter = t.router({
  getCategoryListJson: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        count: v.optional(v.pipe(v.number(), v.integer()), 10),
        page_cursor: v.optional(v.string()),
        parent_id: v.optional(v.string()),
        params: v.optional(v.string(), 'id,parent_id,name,description'),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        created_from: v.optional(v.string()),
        created_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        avail: v.optional(v.boolean(), true),
      }),
    )
    .output(ModelResponseCategoryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
