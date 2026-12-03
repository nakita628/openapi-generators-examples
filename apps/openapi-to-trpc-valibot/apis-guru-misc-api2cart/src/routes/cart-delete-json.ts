import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const cartDeleteJsonRouter = t.router({
  deleteCartDeleteJson: t.procedure
    .input(v.object({ delete_bridge: v.optional(v.boolean(), true) }))
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ store: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
