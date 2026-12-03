import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BasketSchema } from '../components'

const t = initTRPC.create()

export const basketInfoJsonRouter = t.router({
  getBasketInfoJson: t.procedure
    .input(
      v.object({
        id: v.string(),
        store_id: v.optional(v.string()),
        params: v.optional(v.string(), 'force_all'),
        exclude: v.optional(v.string()),
        response_fields: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: BasketSchema,
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
