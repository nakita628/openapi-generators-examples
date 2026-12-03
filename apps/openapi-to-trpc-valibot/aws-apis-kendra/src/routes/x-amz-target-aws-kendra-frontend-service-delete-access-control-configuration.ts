import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteAccessControlConfigurationRequestSchema,
  DeleteAccessControlConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDeleteAccessControlConfigurationRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDeleteAccessControlConfiguration: t.procedure
    .input(DeleteAccessControlConfigurationRequestSchema)
    .output(DeleteAccessControlConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
