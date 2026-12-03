import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDeviceRequestSchema, GetDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceGetDeviceRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceGetDevice: t.procedure
    .input(Schema.toStandardSchemaV1(GetDeviceRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDeviceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
