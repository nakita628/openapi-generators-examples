import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeLocationFsxWindowsRequestSchema,
  DescribeLocationFsxWindowsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDescribeLocationFsxWindowsRouter = t.router({
  postXAmzTargetFmrsServiceDescribeLocationFsxWindows: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeLocationFsxWindowsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeLocationFsxWindowsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
