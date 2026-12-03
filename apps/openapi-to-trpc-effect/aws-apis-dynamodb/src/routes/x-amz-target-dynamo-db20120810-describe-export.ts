import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeExportInputSchema, DescribeExportOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DescribeExportRouter = t.router({
  postXAmzTargetDynamoDB20120810DescribeExport: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeExportInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeExportOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
