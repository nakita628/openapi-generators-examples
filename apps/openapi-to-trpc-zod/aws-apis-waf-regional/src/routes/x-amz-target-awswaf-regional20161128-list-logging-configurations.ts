import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListLoggingConfigurationsRequestSchema,
  ListLoggingConfigurationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128ListLoggingConfigurationsRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128ListLoggingConfigurations: t.procedure
    .input(ListLoggingConfigurationsRequestSchema)
    .output(ListLoggingConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
