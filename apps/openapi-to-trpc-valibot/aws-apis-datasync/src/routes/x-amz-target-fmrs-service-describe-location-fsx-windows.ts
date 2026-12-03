import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeLocationFsxWindowsRequestSchema,
  DescribeLocationFsxWindowsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDescribeLocationFsxWindowsRouter = t.router({
  postXAmzTargetFmrsServiceDescribeLocationFsxWindows: t.procedure
    .input(DescribeLocationFsxWindowsRequestSchema)
    .output(DescribeLocationFsxWindowsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
