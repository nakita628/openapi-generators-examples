import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AdminGetDeviceRequestSchema, AdminGetDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminGetDeviceRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminGetDevice: t.procedure
    .input(Schema.toStandardSchemaV1(AdminGetDeviceRequestSchema))
    .output(Schema.toStandardSchemaV1(AdminGetDeviceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
