import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AdminListDevicesRequestSchema, AdminListDevicesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminListDevicesRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminListDevices: t.procedure
    .input(Schema.toStandardSchemaV1(AdminListDevicesRequestSchema))
    .output(Schema.toStandardSchemaV1(AdminListDevicesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
