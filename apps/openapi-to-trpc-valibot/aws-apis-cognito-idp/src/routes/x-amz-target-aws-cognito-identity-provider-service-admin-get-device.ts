import { initTRPC, TRPCError } from '@trpc/server'
import { AdminGetDeviceRequestSchema, AdminGetDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminGetDeviceRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminGetDevice: t.procedure
    .input(AdminGetDeviceRequestSchema)
    .output(AdminGetDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
