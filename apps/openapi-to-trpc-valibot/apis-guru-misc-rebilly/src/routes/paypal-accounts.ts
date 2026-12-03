import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PayPalAccountSchema } from '../components'

const t = initTRPC.create()

export const paypalAccountsRouter = t.router({
  getPaypalAccounts: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.string(),
          sort: v.array(v.string()),
          limit: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
          q: v.string(),
          expand: v.string(),
        }),
      ),
    )
    .output(v.array(PayPalAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaypalAccounts: t.procedure
    .input(PayPalAccountSchema)
    .output(PayPalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaypalAccountsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(PayPalAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPaypalAccountsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        body: PayPalAccountSchema,
      }),
    )
    .output(PayPalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaypalAccountsIdDeactivation: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(PayPalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
