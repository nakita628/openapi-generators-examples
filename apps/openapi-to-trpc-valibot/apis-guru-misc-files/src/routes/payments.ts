import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccountLineItemEntitySchema } from '../components'

const t = initTRPC.create()

export const paymentsRouter = t.router({
  getPayments: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.string(),
          per_page: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(AccountLineItemEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(AccountLineItemEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
