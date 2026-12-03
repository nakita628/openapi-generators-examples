import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListLoggingConfigurationsRequestSchema,
  ListLoggingConfigurationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729ListLoggingConfigurationsRouter = t.router({
  postXAmzTargetAWSWAF20190729ListLoggingConfigurations: t.procedure
    .input(ListLoggingConfigurationsRequestSchema)
    .output(ListLoggingConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
