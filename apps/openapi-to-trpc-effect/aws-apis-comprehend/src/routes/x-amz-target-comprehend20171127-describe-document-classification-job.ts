import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeDocumentClassificationJobRequestSchema,
  DescribeDocumentClassificationJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeDocumentClassificationJobRouter = t.router({
  postXAmzTargetComprehend20171127DescribeDocumentClassificationJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeDocumentClassificationJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeDocumentClassificationJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
