import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const categoryCountJsonRouter = t.router({
  getCategoryCountJson: t.procedure
    .input(
      v.object({
        parent_id: v.optional(v.string()),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        created_from: v.optional(v.string()),
        created_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        avail: v.optional(v.boolean(), true),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ categories_count: v.pipe(v.number(), v.integer()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
