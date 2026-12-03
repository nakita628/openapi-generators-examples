import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteAutoScalingConfigurationRequestSchema,
  DeleteAutoScalingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerDeleteAutoScalingConfigurationRouter = t.router({
  postXAmzTargetAppRunnerDeleteAutoScalingConfiguration: t.procedure
    .input(DeleteAutoScalingConfigurationRequestSchema)
    .output(DeleteAutoScalingConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
