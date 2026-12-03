import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeLocationHdfsRequestSchema,
  DescribeLocationHdfsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDescribeLocationHdfsRouter = t.router({
  postXAmzTargetFmrsServiceDescribeLocationHdfs: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeLocationHdfsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeLocationHdfsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
