import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeConfigurationRecorderStatusRequestSchema,
  DescribeConfigurationRecorderStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeConfigurationRecorderStatusRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeConfigurationRecorderStatus: t.procedure
    .input(DescribeConfigurationRecorderStatusRequestSchema)
    .output(DescribeConfigurationRecorderStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
