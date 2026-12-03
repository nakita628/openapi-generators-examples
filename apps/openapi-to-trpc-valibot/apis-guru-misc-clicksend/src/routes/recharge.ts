import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const rechargeRouter = t.router({
  getRechargeCreditCard: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putRechargeCreditCard: t.procedure
    .input(
      v.pipe(
        v.object({
          bank_name: v.pipe(
            v.string(),
            v.description("Your bank's name that issued the credit card."),
          ),
          cvc: v.pipe(v.number(), v.description('Your CVC digits.')),
          expiry_month: v.pipe(v.number(), v.description('Your credit card expiry month.')),
          expiry_year: v.optional(
            v.pipe(v.number(), v.description('Your credit card expiry year.')),
          ),
          name: v.pipe(v.string(), v.description('Your name.')),
          number: v.optional(v.pipe(v.number(), v.description('Your credit card no.'))),
        }),
        v.metadata({
          examples: [
            {
              bank_name: 'Robotic Banking',
              cvc: '123',
              expiry_month: '05',
              expiry_year: '2016',
              name: 'Roland Robot',
              number: '5520000000000000',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRechargePackagesCountryCountry: t.procedure
    .input(v.object({ country: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRechargePurchasePackageId: t.procedure
    .input(v.object({ package_id: v.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRechargeTransactions: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRechargeTransactionsTransactionId: t.procedure
    .input(v.object({ transaction_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
