import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeConditionalForwardersRequestSchema,
  DescribeConditionalForwardersResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeConditionalForwardersRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeConditionalForwarders: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeConditionalForwardersRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeConditionalForwardersResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
