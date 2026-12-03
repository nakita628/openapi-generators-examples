import { initTRPC, TRPCError } from '@trpc/server'
import {
  AdminUpdateDeviceStatusRequestSchema,
  AdminUpdateDeviceStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateDeviceStatusRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateDeviceStatus: t.procedure
    .input(AdminUpdateDeviceStatusRequestSchema)
    .output(AdminUpdateDeviceStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
