import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteInstanceAccessControlAttributeConfigurationRequestSchema,
  DeleteInstanceAccessControlAttributeConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceDeleteInstanceAccessControlAttributeConfigurationRouter =
  t.router({
    postXAmzTargetSWBExternalServiceDeleteInstanceAccessControlAttributeConfiguration: t.procedure
      .input(DeleteInstanceAccessControlAttributeConfigurationRequestSchema)
      .output(DeleteInstanceAccessControlAttributeConfigurationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
