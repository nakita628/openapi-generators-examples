import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const categoryImageDeleteJsonRouter = t.router({
  deleteCategoryImageDeleteJson: t.procedure
    .input(
      v.object({ category_id: v.string(), image_id: v.string(), store_id: v.optional(v.string()) }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ deleted: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
