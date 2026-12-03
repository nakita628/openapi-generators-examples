import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OrderAddSchema } from '../components'

const t = initTRPC.create()

export const orderAddJsonRouter = t.router({
  postOrderAddJson: t.procedure
    .input(OrderAddSchema)
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ order_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
