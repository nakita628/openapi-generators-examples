import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeImportInputSchema, DescribeImportOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DescribeImportRouter = t.router({
  postXAmzTargetDynamoDB20120810DescribeImport: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeImportInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeImportOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
