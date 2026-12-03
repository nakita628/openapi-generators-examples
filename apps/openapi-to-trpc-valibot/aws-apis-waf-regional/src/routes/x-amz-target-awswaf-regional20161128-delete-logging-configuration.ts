import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteLoggingConfigurationRequestSchema,
  DeleteLoggingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128DeleteLoggingConfigurationRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128DeleteLoggingConfiguration: t.procedure
    .input(DeleteLoggingConfigurationRequestSchema)
    .output(DeleteLoggingConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
