import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const rechargeRouter = t.router({
  getRechargeCreditCard: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putRechargeCreditCard: t.procedure
    .input(
      z
        .object({
          bank_name: z
            .string()
            .meta({ description: "Your bank's name that issued the credit card." }),
          cvc: z.number().meta({ description: 'Your CVC digits.' }),
          expiry_month: z.number().meta({ description: 'Your credit card expiry month.' }),
          expiry_year: z
            .number()
            .meta({ description: 'Your credit card expiry year.' })
            .exactOptional(),
          name: z.string().meta({ description: 'Your name.' }),
          number: z.number().meta({ description: 'Your credit card no.' }).exactOptional(),
        })
        .meta({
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRechargePackagesCountryCountry: t.procedure
    .input(z.object({ country: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRechargePurchasePackageId: t.procedure
    .input(z.object({ package_id: z.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRechargeTransactions: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRechargeTransactionsTransactionId: t.procedure
    .input(z.object({ transaction_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
