import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  PaymentInstrumentGroupInfoSchema,
  PaymentInstrumentGroupSchema,
  TransactionRulesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const paymentInstrumentGroupsRouter = t.router({
  postPaymentInstrumentGroups: t.procedure
    .input(PaymentInstrumentGroupInfoSchema)
    .output(PaymentInstrumentGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentInstrumentGroupsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(PaymentInstrumentGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentInstrumentGroupsIdTransactionRules: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TransactionRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
