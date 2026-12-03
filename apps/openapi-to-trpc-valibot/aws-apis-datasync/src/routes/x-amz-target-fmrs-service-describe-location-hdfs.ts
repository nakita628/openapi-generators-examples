import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeLocationHdfsRequestSchema,
  DescribeLocationHdfsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDescribeLocationHdfsRouter = t.router({
  postXAmzTargetFmrsServiceDescribeLocationHdfs: t.procedure
    .input(DescribeLocationHdfsRequestSchema)
    .output(DescribeLocationHdfsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
