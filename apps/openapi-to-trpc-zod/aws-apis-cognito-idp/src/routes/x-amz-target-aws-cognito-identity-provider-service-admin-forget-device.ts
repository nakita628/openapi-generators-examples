import { initTRPC, TRPCError } from '@trpc/server'
import { AdminForgetDeviceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminForgetDeviceRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminForgetDevice: t.procedure
    .input(AdminForgetDeviceRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
