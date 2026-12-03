import { initTRPC, TRPCError } from '@trpc/server'
import { ListDevicesRequestSchema, ListDevicesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceListDevicesRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceListDevices: t.procedure
    .input(ListDevicesRequestSchema)
    .output(ListDevicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
