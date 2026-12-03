import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AdminInitiateAuthRequestSchema, AdminInitiateAuthResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityProviderServiceAdminInitiateAuthRouter = t.router({
  postXAmzTargetAWSCognitoIdentityProviderServiceAdminInitiateAuth: t.procedure
    .input(Schema.toStandardSchemaV1(AdminInitiateAuthRequestSchema))
    .output(Schema.toStandardSchemaV1(AdminInitiateAuthResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
