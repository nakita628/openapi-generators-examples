import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CurrencySchema } from '../components'

const t = initTRPC.create()

export const productCurrencyListJsonRouter = t.router({
  getProductCurrencyListJson: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        count: v.optional(v.pipe(v.number(), v.integer()), 10),
        params: v.optional(v.string(), 'name,iso3,default,avail'),
        page_cursor: v.optional(v.string()),
        exclude: v.optional(v.string()),
        response_fields: v.optional(v.string()),
        default: v.optional(v.boolean()),
        avail: v.optional(v.boolean()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ currency: v.array(CurrencySchema) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
