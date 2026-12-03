import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AdminUpdateDeviceStatusRequestSchema,
  AdminUpdateDeviceStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateDeviceStatusRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminUpdateDeviceStatus: t.procedure
    .input(Schema.toStandardSchemaV1(AdminUpdateDeviceStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(AdminUpdateDeviceStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
