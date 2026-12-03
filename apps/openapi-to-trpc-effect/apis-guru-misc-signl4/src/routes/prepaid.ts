import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PrepaidBalanceInfoSchema,
  PrepaidSettingsInfoSchema,
  PrepaidTransactionInfoSchema,
} from '../components'

const t = initTRPC.create()

export const prepaidRouter = t.router({
  getPrepaidBalance: t.procedure
    .output(Schema.toStandardSchemaV1(PrepaidBalanceInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrepaidSettings: t.procedure
    .output(Schema.toStandardSchemaV1(PrepaidSettingsInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPrepaidSettings: t.procedure
    .input(Schema.toStandardSchemaV1(PrepaidSettingsInfoSchema))
    .output(Schema.toStandardSchemaV1(PrepaidSettingsInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrepaidTransactions: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(PrepaidTransactionInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
