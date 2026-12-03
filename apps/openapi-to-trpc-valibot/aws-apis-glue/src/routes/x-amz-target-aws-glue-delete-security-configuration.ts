import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteSecurityConfigurationRequestSchema,
  DeleteSecurityConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteSecurityConfigurationRouter = t.router({
  postXAmzTargetAWSGlueDeleteSecurityConfiguration: t.procedure
    .input(DeleteSecurityConfigurationRequestSchema)
    .output(DeleteSecurityConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
