import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeApplicationVersionRequestSchema,
  DescribeApplicationVersionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523DescribeApplicationVersionRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523DescribeApplicationVersion: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeApplicationVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeApplicationVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
