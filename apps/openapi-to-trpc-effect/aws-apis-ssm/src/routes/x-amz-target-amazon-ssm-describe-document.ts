import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeDocumentRequestSchema, DescribeDocumentResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeDocumentRouter = t.router({
  postXAmzTargetAmazonSSMDescribeDocument: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeDocumentRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeDocumentResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
