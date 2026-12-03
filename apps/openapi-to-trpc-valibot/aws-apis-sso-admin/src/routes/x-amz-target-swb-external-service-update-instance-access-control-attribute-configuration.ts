import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateInstanceAccessControlAttributeConfigurationRequestSchema,
  UpdateInstanceAccessControlAttributeConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceUpdateInstanceAccessControlAttributeConfigurationRouter =
  t.router({
    postXAmzTargetSWBExternalServiceUpdateInstanceAccessControlAttributeConfiguration: t.procedure
      .input(UpdateInstanceAccessControlAttributeConfigurationRequestSchema)
      .output(UpdateInstanceAccessControlAttributeConfigurationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
