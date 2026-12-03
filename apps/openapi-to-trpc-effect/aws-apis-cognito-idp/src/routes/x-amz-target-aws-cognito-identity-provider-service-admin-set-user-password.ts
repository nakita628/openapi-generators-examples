import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AdminSetUserPasswordRequestSchema,
  AdminSetUserPasswordResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserPasswordRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminSetUserPassword: t.procedure
    .input(Schema.toStandardSchemaV1(AdminSetUserPasswordRequestSchema))
    .output(Schema.toStandardSchemaV1(AdminSetUserPasswordResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
