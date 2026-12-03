import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const accountCartListJsonRouter = t.router({
  getAccountCartListJson: t.procedure
    .input(
      v.object({
        params: v.optional(v.string(), 'force_all'),
        exclude: v.optional(v.string()),
        request_from_date: v.optional(v.string()),
        request_to_date: v.optional(v.string()),
        store_url: v.optional(v.string()),
        store_key: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              carts: v.array(
                v.partial(
                  v.object({
                    cart_id: v.string(),
                    id: v.string(),
                    store_key: v.string(),
                    total_calls: v.string(),
                    url: v.string(),
                  }),
                ),
              ),
              carts_count: v.pipe(v.number(), v.integer()),
            }),
          ),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
