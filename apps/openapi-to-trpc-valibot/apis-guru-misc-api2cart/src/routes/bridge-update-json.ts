import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const bridgeUpdateJsonRouter = t.router({
  postBridgeUpdateJson: t.procedure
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
