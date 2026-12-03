import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const productStoreAssignJsonRouter = t.router({
  postProductStoreAssignJson: t.procedure
    .input(v.object({ product_id: v.string(), store_id: v.string() }))
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
