import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListLoggingConfigurationsRequestSchema,
  ListLoggingConfigurationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824ListLoggingConfigurationsRouter = t.router({
  postXAmzTargetAWSWAF20150824ListLoggingConfigurations: t.procedure
    .input(ListLoggingConfigurationsRequestSchema)
    .output(ListLoggingConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
