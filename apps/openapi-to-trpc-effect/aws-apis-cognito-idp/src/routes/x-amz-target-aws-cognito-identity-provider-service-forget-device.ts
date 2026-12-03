import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ForgetDeviceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceForgetDeviceRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceForgetDevice: t.procedure
    .input(Schema.toStandardSchemaV1(ForgetDeviceRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
