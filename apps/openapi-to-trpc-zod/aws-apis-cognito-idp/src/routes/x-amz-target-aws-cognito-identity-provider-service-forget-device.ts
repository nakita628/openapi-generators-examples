import { initTRPC, TRPCError } from '@trpc/server'
import { ForgetDeviceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceForgetDeviceRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceForgetDevice: t.procedure
    .input(ForgetDeviceRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
