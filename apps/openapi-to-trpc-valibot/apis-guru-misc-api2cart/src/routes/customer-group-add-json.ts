import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const customerGroupAddJsonRouter = t.router({
  postCustomerGroupAddJson: t.procedure
    .input(
      v.object({
        name: v.string(),
        store_id: v.optional(v.string()),
        stores_ids: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.object({}),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
