import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeAttachmentRequestSchema, DescribeAttachmentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSupport20130415DescribeAttachmentRouter = t.router({
  postXAmzTargetAWSSupport20130415DescribeAttachment: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAttachmentRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAttachmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
