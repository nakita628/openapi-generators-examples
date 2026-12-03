import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeEventTopicsRequestSchema, DescribeEventTopicsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeEventTopicsRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeEventTopics: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeEventTopicsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeEventTopicsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
