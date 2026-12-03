import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDataSourceInputSchema, GetDataSourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212GetDataSourceRouter = t.router({
  postXAmzTargetAmazonML20141212GetDataSource: t.procedure
    .input(Schema.toStandardSchemaV1(GetDataSourceInputSchema))
    .output(Schema.toStandardSchemaV1(GetDataSourceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
