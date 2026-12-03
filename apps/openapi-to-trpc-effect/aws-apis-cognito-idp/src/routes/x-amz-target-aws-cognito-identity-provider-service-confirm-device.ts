import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConfirmDeviceRequestSchema, ConfirmDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceConfirmDeviceRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceConfirmDevice: t.procedure
    .input(Schema.toStandardSchemaV1(ConfirmDeviceRequestSchema))
    .output(Schema.toStandardSchemaV1(ConfirmDeviceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
