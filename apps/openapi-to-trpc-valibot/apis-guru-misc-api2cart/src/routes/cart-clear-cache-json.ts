import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const cartClearCacheJsonRouter = t.router({
  postCartClearCacheJson: t.procedure
    .input(v.object({ cache_type: v.string() }))
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ cache_cleared: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
