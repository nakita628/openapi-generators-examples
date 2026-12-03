import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const attributeUpdateJsonRouter = t.router({
  postAttributeUpdateJson: t.procedure
    .input(
      v.object({
        id: v.string(),
        name: v.string(),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ updated: v.boolean() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
