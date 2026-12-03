import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const cartListJsonRouter = t.router({
  getCartListJson: t.procedure
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              supported_carts: v.array(
                v.partial(
                  v.object({
                    cart_id: v.string(),
                    cart_name: v.string(),
                    cart_versions: v.string(),
                    params: v.array(v.string()),
                  }),
                ),
              ),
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
