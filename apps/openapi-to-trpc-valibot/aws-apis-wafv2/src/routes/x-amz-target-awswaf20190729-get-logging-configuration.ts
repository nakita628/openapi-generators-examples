import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetLoggingConfigurationRequestSchema,
  GetLoggingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729GetLoggingConfigurationRouter = t.router({
  postXAmzTargetAWSWAF20190729GetLoggingConfiguration: t.procedure
    .input(GetLoggingConfigurationRequestSchema)
    .output(GetLoggingConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
