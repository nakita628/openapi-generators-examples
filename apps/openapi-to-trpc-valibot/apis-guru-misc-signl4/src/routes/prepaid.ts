import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  PrepaidBalanceInfoSchema,
  PrepaidSettingsInfoSchema,
  PrepaidTransactionInfoSchema,
} from '../components'

const t = initTRPC.create()

export const prepaidRouter = t.router({
  getPrepaidBalance: t.procedure.output(PrepaidBalanceInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPrepaidSettings: t.procedure.output(PrepaidSettingsInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putPrepaidSettings: t.procedure
    .input(PrepaidSettingsInfoSchema)
    .output(PrepaidSettingsInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrepaidTransactions: t.procedure.output(v.array(PrepaidTransactionInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
