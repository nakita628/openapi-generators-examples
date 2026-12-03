import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetSecurityConfigurationRequestSchema,
  GetSecurityConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetSecurityConfigurationRouter = t.router({
  postXAmzTargetAWSGlueGetSecurityConfiguration: t.procedure
    .input(GetSecurityConfigurationRequestSchema)
    .output(GetSecurityConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
