import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CartSchema } from '../components'

const t = initTRPC.create()

export const cartInfoJsonRouter = t.router({
  getCartInfoJson: t.procedure
    .input(
      v.object({
        params: v.optional(v.string(), 'store_name,store_url,db_prefix'),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
        store_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: CartSchema,
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
