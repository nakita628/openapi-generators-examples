import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeLocationFsxOpenZfsRequestSchema,
  DescribeLocationFsxOpenZfsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDescribeLocationFsxOpenZfsRouter = t.router({
  postXAmzTargetFmrsServiceDescribeLocationFsxOpenZfs: t.procedure
    .input(DescribeLocationFsxOpenZfsRequestSchema)
    .output(DescribeLocationFsxOpenZfsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
