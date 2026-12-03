import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateDataSourceInputSchema, UpdateDataSourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212UpdateDataSourceRouter = t.router({
  postXAmzTargetAmazonML20141212UpdateDataSource: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDataSourceInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateDataSourceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
