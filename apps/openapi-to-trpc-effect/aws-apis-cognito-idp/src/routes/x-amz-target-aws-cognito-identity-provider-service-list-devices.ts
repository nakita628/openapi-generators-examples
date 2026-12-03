import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListDevicesRequestSchema, ListDevicesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceListDevicesRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceListDevices: t.procedure
    .input(Schema.toStandardSchemaV1(ListDevicesRequestSchema))
    .output(Schema.toStandardSchemaV1(ListDevicesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
