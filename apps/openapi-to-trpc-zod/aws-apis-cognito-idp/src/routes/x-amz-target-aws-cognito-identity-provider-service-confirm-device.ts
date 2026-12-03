import { initTRPC, TRPCError } from '@trpc/server'
import { ConfirmDeviceRequestSchema, ConfirmDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceConfirmDeviceRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceConfirmDevice: t.procedure
    .input(ConfirmDeviceRequestSchema)
    .output(ConfirmDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
