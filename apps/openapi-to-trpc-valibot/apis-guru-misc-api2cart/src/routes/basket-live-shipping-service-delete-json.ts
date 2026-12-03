import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const basketLiveShippingServiceDeleteJsonRouter = t.router({
  deleteBasketLiveShippingServiceDeleteJson: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ status: v.boolean() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
