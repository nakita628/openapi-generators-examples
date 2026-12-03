import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const categoryFindJsonRouter = t.router({
  getCategoryFindJson: t.procedure
    .input(
      v.object({
        find_value: v.string(),
        find_where: v.optional(v.string(), 'name'),
        find_params: v.optional(v.string(), 'whole_words'),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              category: v.array(
                v.partial(v.object({ description: v.string(), id: v.string(), name: v.string() })),
              ),
            }),
          ),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
