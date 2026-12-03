import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeRecordInputSchema, DescribeRecordOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDescribeRecordRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDescribeRecord: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeRecordInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeRecordOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
