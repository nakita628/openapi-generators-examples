import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const cartBridgeJsonRouter = t.router({
  getCartBridgeJson: t.procedure
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ bridge: v.string(), store_key: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
