import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeArchiveRequestSchema, DescribeArchiveResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDescribeArchiveRouter = t.router({
  postXAmzTargetAWSEventsDescribeArchive: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeArchiveRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeArchiveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
