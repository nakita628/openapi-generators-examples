import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const categoryImageAddJsonRouter = t.router({
  postCategoryImageAddJson: t.procedure
    .input(
      v.object({
        category_id: v.string(),
        image_name: v.string(),
        url: v.string(),
        label: v.optional(v.string()),
        mime: v.optional(v.string()),
        type: v.picklist(['base', 'thumbnail']),
        position: v.optional(v.pipe(v.number(), v.integer()), 0),
        store_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ image_path: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
