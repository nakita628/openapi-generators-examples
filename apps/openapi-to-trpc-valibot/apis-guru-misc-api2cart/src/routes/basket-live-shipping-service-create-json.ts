import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const basketLiveShippingServiceCreateJsonRouter = t.router({
  postBasketLiveShippingServiceCreateJson: t.procedure
    .input(v.object({ store_id: v.optional(v.string()), name: v.string(), callback: v.string() }))
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ id: v.pipe(v.number(), v.integer()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
