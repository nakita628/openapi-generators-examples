import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AdminResetUserPasswordRequestSchema,
  AdminResetUserPasswordResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminResetUserPasswordRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminResetUserPassword: t.procedure
    .input(Schema.toStandardSchemaV1(AdminResetUserPasswordRequestSchema))
    .output(Schema.toStandardSchemaV1(AdminResetUserPasswordResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
