import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteObservabilityConfigurationRequestSchema,
  DeleteObservabilityConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerDeleteObservabilityConfigurationRouter = t.router({
  postXAmzTargetAppRunnerDeleteObservabilityConfiguration: t.procedure
    .input(DeleteObservabilityConfigurationRequestSchema)
    .output(DeleteObservabilityConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
