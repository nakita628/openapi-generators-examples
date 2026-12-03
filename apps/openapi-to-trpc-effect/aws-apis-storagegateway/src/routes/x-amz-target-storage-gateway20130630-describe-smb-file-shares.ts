import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeSMBFileSharesInputSchema, DescribeSMBFileSharesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeSMBFileSharesRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeSMBFileShares: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeSMBFileSharesInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeSMBFileSharesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
