import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListOfferingTransactionsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListOfferingTransactionsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListOfferingTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ nextToken: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(ListOfferingTransactionsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
