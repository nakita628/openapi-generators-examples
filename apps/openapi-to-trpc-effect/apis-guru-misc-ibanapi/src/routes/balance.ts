import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BalanceResponseSchema } from '../components'

const t = initTRPC.create()

export const balanceRouter = t.router({
  getBalance: t.procedure.output(Schema.toStandardSchemaV1(BalanceResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
