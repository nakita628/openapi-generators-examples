import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeConfigurationRecordersRequestSchema,
  DescribeConfigurationRecordersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeConfigurationRecordersRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeConfigurationRecorders: t.procedure
    .input(DescribeConfigurationRecordersRequestSchema)
    .output(DescribeConfigurationRecordersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
