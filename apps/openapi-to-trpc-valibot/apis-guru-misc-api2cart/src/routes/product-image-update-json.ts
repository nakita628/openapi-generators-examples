import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const productImageUpdateJsonRouter = t.router({
  putProductImageUpdateJson: t.procedure
    .input(
      v.object({
        product_id: v.string(),
        image_name: v.optional(v.string()),
        type: v.optional(v.string(), 'additional'),
        label: v.optional(v.string()),
        position: v.optional(v.pipe(v.number(), v.integer())),
        id: v.string(),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        hidden: v.optional(v.boolean()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ updated: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
