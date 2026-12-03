import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateDeviceStatusRequestSchema, UpdateDeviceStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceUpdateDeviceStatusRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceUpdateDeviceStatus: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDeviceStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateDeviceStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
