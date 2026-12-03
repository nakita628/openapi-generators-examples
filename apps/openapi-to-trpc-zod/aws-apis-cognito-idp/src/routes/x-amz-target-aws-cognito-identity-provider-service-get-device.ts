import { initTRPC, TRPCError } from '@trpc/server'
import { GetDeviceRequestSchema, GetDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceGetDeviceRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceGetDevice: t.procedure
    .input(GetDeviceRequestSchema)
    .output(GetDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
