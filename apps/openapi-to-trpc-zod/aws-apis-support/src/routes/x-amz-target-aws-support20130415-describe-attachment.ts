import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeAttachmentRequestSchema, DescribeAttachmentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSupport20130415DescribeAttachmentRouter = t.router({
  postXAmzTargetAWSSupport20130415DescribeAttachment: t.procedure
    .input(DescribeAttachmentRequestSchema)
    .output(DescribeAttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
