import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetLoggingConfigurationRequestSchema,
  GetLoggingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetLoggingConfigurationRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetLoggingConfiguration: t.procedure
    .input(GetLoggingConfigurationRequestSchema)
    .output(GetLoggingConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
