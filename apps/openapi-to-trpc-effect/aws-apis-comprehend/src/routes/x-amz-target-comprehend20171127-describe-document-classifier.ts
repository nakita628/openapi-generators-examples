import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeDocumentClassifierRequestSchema,
  DescribeDocumentClassifierResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeDocumentClassifierRouter = t.router({
  postXAmzTargetComprehend20171127DescribeDocumentClassifier: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeDocumentClassifierRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeDocumentClassifierResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
