import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDataSourceInputSchema, DeleteDataSourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212DeleteDataSourceRouter = t.router({
  postXAmzTargetAmazonML20141212DeleteDataSource: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDataSourceInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteDataSourceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
