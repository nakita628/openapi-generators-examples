import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AdminForgetDeviceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminForgetDeviceRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminForgetDevice: t.procedure
    .input(Schema.toStandardSchemaV1(AdminForgetDeviceRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
