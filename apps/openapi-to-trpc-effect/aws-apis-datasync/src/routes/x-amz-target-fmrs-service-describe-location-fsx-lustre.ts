import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeLocationFsxLustreRequestSchema,
  DescribeLocationFsxLustreResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDescribeLocationFsxLustreRouter = t.router({
  postXAmzTargetFmrsServiceDescribeLocationFsxLustre: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeLocationFsxLustreRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeLocationFsxLustreResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
