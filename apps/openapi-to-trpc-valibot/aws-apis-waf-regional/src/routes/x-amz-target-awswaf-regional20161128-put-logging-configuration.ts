import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutLoggingConfigurationRequestSchema,
  PutLoggingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128PutLoggingConfigurationRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128PutLoggingConfiguration: t.procedure
    .input(PutLoggingConfigurationRequestSchema)
    .output(PutLoggingConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
