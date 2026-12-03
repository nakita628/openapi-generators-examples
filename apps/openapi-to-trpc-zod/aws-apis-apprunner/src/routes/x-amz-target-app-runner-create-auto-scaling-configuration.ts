import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateAutoScalingConfigurationRequestSchema,
  CreateAutoScalingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerCreateAutoScalingConfigurationRouter = t.router({
  postXAmzTargetAppRunnerCreateAutoScalingConfiguration: t.procedure
    .input(CreateAutoScalingConfigurationRequestSchema)
    .output(CreateAutoScalingConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
