import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const cartConfigJsonRouter = t.router({
  getCartConfigJson: t.procedure
    .input(
      v.object({
        params: v.optional(v.string(), 'store_name,store_url,db_prefix'),
        exclude: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({ db_prefix: v.string(), store_name: v.string(), store_url: v.string() }),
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
