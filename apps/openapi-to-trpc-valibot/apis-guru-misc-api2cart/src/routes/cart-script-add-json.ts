import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const cartScriptAddJsonRouter = t.router({
  postCartScriptAddJson: t.procedure
    .input(
      v.object({
        name: v.optional(v.string()),
        description: v.optional(v.string()),
        html: v.optional(v.string()),
        src: v.optional(v.string()),
        load_method: v.optional(v.string()),
        scope: v.optional(v.string(), 'storefront'),
        store_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ script_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
