import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateSecurityConfigurationRequestSchema,
  CreateSecurityConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateSecurityConfigurationRouter = t.router({
  postXAmzTargetAWSGlueCreateSecurityConfiguration: t.procedure
    .input(CreateSecurityConfigurationRequestSchema)
    .output(CreateSecurityConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
