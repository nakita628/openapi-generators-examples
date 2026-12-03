import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetAccountBalanceRequestSchema, GetAccountBalanceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117GetAccountBalanceRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117GetAccountBalance: t.procedure
    .input(Schema.toStandardSchemaV1(GetAccountBalanceRequestSchema))
    .output(Schema.toStandardSchemaV1(GetAccountBalanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
